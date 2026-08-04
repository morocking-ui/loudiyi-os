// lib/hooks/useAudit.ts
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { getCurrentUser } from '../user-context';
import { logAudit, AuditAction } from '../audit';

// Hook to log page views
export function usePageViewAudit() {
  const pathname = usePathname();
  const user = getCurrentUser();

  useEffect(() => {
    if (pathname) {
      logAudit(
        user.id,
        user.name,
        'page_view',
        { path: pathname },
        pathname
      );
    }
  }, [pathname, user]);
}

// Hook to log actions
export function useAudit() {
  const user = getCurrentUser();

  const logAction = (action: AuditAction, details: Record<string, any> = {}) => {
    logAudit(
      user.id,
      user.name,
      action,
      details,
      typeof window !== 'undefined' ? window.location.pathname : 'unknown'
    );
  };

  return { logAction, user };
}