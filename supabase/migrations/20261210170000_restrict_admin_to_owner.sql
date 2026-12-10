CREATE OR REPLACE FUNCTION public.is_portfolio_owner()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT auth.uid() IS NOT NULL
    AND lower(COALESCE(auth.jwt() ->> 'email', '')) = 'tarundodiya101@gmail.com'
    AND EXISTS (
      SELECT 1
      FROM auth.users AS account
      WHERE account.id = auth.uid()
        AND account.email_confirmed_at IS NOT NULL
        AND lower(account.email) = 'tarundodiya101@gmail.com'
    )
    AND EXISTS (
      SELECT 1
      FROM public.user_roles AS assigned_role
      WHERE assigned_role.user_id = auth.uid()
        AND assigned_role.role = 'admin'::public.app_role
    );
$$;

REVOKE ALL ON FUNCTION public.is_portfolio_owner() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_portfolio_owner() TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.sync_portfolio_owner_role()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF lower(COALESCE(NEW.email, '')) = 'tarundodiya101@gmail.com'
     AND NEW.email_confirmed_at IS NOT NULL THEN
    INSERT INTO public.user_roles (user_id, role)
    SELECT NEW.id, 'admin'::public.app_role
    WHERE NOT EXISTS (
      SELECT 1
      FROM public.user_roles AS assigned_role
      WHERE assigned_role.user_id = NEW.id
        AND assigned_role.role = 'admin'::public.app_role
    );
  ELSE
    DELETE FROM public.user_roles AS assigned_role
    WHERE assigned_role.user_id = NEW.id
      AND assigned_role.role = 'admin'::public.app_role;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS sync_portfolio_owner_role ON auth.users;
CREATE TRIGGER sync_portfolio_owner_role
AFTER INSERT OR UPDATE ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.sync_portfolio_owner_role();

DELETE FROM public.user_roles AS assigned_role
WHERE assigned_role.role = 'admin'::public.app_role
  AND NOT EXISTS (
    SELECT 1
    FROM auth.users AS account
    WHERE account.id = assigned_role.user_id
      AND account.email_confirmed_at IS NOT NULL
      AND lower(account.email) = 'tarundodiya101@gmail.com'
  );

INSERT INTO public.user_roles (user_id, role)
SELECT account.id, 'admin'::public.app_role
FROM auth.users AS account
WHERE account.email_confirmed_at IS NOT NULL
  AND lower(account.email) = 'tarundodiya101@gmail.com'
  AND NOT EXISTS (
    SELECT 1
    FROM public.user_roles AS assigned_role
    WHERE assigned_role.user_id = account.id
      AND assigned_role.role = 'admin'::public.app_role
  );

ALTER TABLE public.contact_inquiries ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS owner_only_contact_inquiries ON public.contact_inquiries;
CREATE POLICY owner_only_contact_inquiries
ON public.contact_inquiries
AS RESTRICTIVE
FOR ALL
TO anon, authenticated
USING (public.is_portfolio_owner())
WITH CHECK (public.is_portfolio_owner());

DROP POLICY IF EXISTS portfolio_owner_contact_inquiries ON public.contact_inquiries;
CREATE POLICY portfolio_owner_contact_inquiries
ON public.contact_inquiries
FOR ALL
TO authenticated
USING (public.is_portfolio_owner())
WITH CHECK (public.is_portfolio_owner());

REVOKE ALL ON TABLE public.contact_inquiries FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.contact_inquiries TO authenticated;
GRANT UPDATE (status) ON public.contact_inquiries TO authenticated;

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS users_read_own_role ON public.user_roles;
CREATE POLICY users_read_own_role
ON public.user_roles
FOR SELECT
TO authenticated
USING (user_id = (SELECT auth.uid()));

DROP POLICY IF EXISTS users_only_read_own_role ON public.user_roles;
CREATE POLICY users_only_read_own_role
ON public.user_roles
AS RESTRICTIVE
FOR SELECT
TO authenticated
USING (user_id = (SELECT auth.uid()));

REVOKE ALL ON TABLE public.user_roles FROM PUBLIC, anon, authenticated;
GRANT SELECT ON public.user_roles TO authenticated;
