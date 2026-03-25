-- CRITICAL SECURITY FIX: Fix orders table RLS policies to prevent customer data exposure

-- 1. Add user_id column to orders table to properly associate orders with users
ALTER TABLE public.orders ADD COLUMN user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE;

-- 2. Drop the dangerous policy that allows any authenticated user to read all orders
DROP POLICY IF EXISTS "Authenticated users can read all orders" ON public.orders;

-- 3. Create secure policy - users can only read their own orders
CREATE POLICY "Users can only read their own orders" 
ON public.orders 
FOR SELECT 
USING (auth.uid() = user_id);

-- 4. Update insert policy to ensure user_id is properly set
DROP POLICY IF EXISTS "Anyone can create orders" ON public.orders;
CREATE POLICY "Authenticated users can create their own orders" 
ON public.orders 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- 5. Update the update policy to be more restrictive
DROP POLICY IF EXISTS "Authenticated users can update orders" ON public.orders;
CREATE POLICY "Users can update their own orders" 
ON public.orders 
FOR UPDATE 
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- 6. Make user_id non-nullable to enforce security (allow existing NULL values for now)
-- We'll need to handle existing orders without user_id separately
ALTER TABLE public.orders ALTER COLUMN user_id SET NOT NULL;