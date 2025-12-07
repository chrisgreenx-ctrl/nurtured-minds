import { useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";

/**
 * This component checks if there's a stored returnTo path after OAuth login
 * and redirects the user to that path once they're authenticated.
 */
export default function OAuthRedirectHandler() {
  const { user, loading } = useAuth();
  const [, setLocation] = useLocation();

  useEffect(() => {
    if (loading) return;
    
    const returnTo = sessionStorage.getItem("oauth_return_to");
    if (returnTo && user) {
      sessionStorage.removeItem("oauth_return_to");
      setLocation(returnTo);
    }
  }, [user, loading, setLocation]);

  return null;
}
