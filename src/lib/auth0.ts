import { Auth0Client } from "@auth0/nextjs-auth0/server";
import { redirect } from "next/navigation";
import { NextResponse } from "next/server";
import { upsertUserFromLogin } from "@/lib/users";

export const ROLES_CLAIM = "https://ecom.com/roles";

export enum AppRole {
  USER = "user",
  ADMIN = "admin",
}

export const AllAppRoles = Object.values(AppRole);

export type Auth0SessionUser = Record<string, unknown> & {
  sub: string;
  name?: string;
  email?: string;
  picture?: string;
};

function tryGetRolesClaimFromIdToken(token: unknown): string[] {
  if (typeof token !== "string") return [];
  const parts = token.split(".");

  if (parts.length < 2) return [];
  try {
    const payload = JSON.parse(
      Buffer.from(
        parts[1].replace(/-/g, "+").replace(/_/g, "/"),
        "base64",
      ).toString("utf8"),
    ) as Record<string, unknown>;
    const roles = payload[ROLES_CLAIM];
    if (Array.isArray(roles)) {
      return roles.filter((v): v is string => typeof v === "string");
    }
    return [];
  } catch {
    return [];
  }
}

function normalizeSessionUser(
  session: unknown,
): Auth0SessionUser | null {
  if (!session || typeof session !== "object") return null;

  const sessionRecord = session as Record<string, unknown>;
  const user = (sessionRecord.user as Auth0SessionUser | undefined) ?? null;
  if (!user) return null;

  const tokenSet = sessionRecord.tokenSet as
    | Record<string, unknown>
    | undefined;
  const userRolesClaim = user[ROLES_CLAIM];
  const rolesFromIdToken = tryGetRolesClaimFromIdToken(tokenSet?.idToken);

  if (!Array.isArray(userRolesClaim) && rolesFromIdToken.length > 0) {
    return { ...user, [ROLES_CLAIM]: rolesFromIdToken };
  }

  return user;
}

function redirectAfterLogin(
  appBaseUrl: string | undefined,
  returnTo: string | undefined,
) {
  if (!appBaseUrl) {
    return new NextResponse(
      "appBaseUrl could not be resolved for the callback redirect.",
      {
        status: 500,
      },
    );
  }

  const path =
    returnTo?.startsWith("/") && !returnTo.startsWith("//") ? returnTo : "/";
  const base = appBaseUrl.endsWith("/") ? appBaseUrl : `${appBaseUrl}/`;

  return NextResponse.redirect(new URL(path.slice(1), base));
}

export const auth0 = new Auth0Client({
  authorizationParameters: process.env.AUTH0_AUDIENCE
    ? { audience: process.env.AUTH0_AUDIENCE }
    : undefined,
  async onCallback(error, ctx, session) {
    if (error) {
      return new NextResponse(error.message, { status: 500 });
    }

    const userToSync = normalizeSessionUser(session);
    if (userToSync) {
      await upsertUserFromLogin(userToSync);
    }

    return redirectAfterLogin(ctx.appBaseUrl, ctx.returnTo);
  },
});

export function getRolesFromUser(
  user: Auth0SessionUser | null | undefined,
): string[] {
  const value = user?.[ROLES_CLAIM];
  if (Array.isArray(value)) {
    return value.filter((v): v is string => typeof v === "string");
  }
  return [];
}

export function hasRole(
  user: Auth0SessionUser | null | undefined,
  role: AppRole,
): boolean {
  return getRolesFromUser(user).includes(role);
}

export function isAdmin(user: Auth0SessionUser | null | undefined): boolean {
  return hasRole(user, AppRole.ADMIN);
}

export async function getSessionUser(): Promise<Auth0SessionUser | null> {
  const session = await auth0.getSession();
  return normalizeSessionUser(session);
}

export async function requireUser(): Promise<Auth0SessionUser> {
  const user = await getSessionUser();
  if (!user) redirect("/auth/login");
  return user;
}

export async function requireAdmin(): Promise<Auth0SessionUser> {
  const user = await requireUser();
  if (!isAdmin(user)) redirect("/forbidden");
  return user;
}

export async function getAdmin(): Promise<Auth0SessionUser | null> {
  const user = await requireUser();
  if (isAdmin(user)) return user;
  return null;
}

export async function requireUserOr401(): Promise<Auth0SessionUser | Response> {
  const user = await getSessionUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });
  return user;
}

export async function requireAdminOr403(): Promise<
  Auth0SessionUser | Response
> {
  const userOrResponse = await requireUserOr401();
  if (userOrResponse instanceof Response) return userOrResponse;
  if (!isAdmin(userOrResponse)) {
    return Response.json({ error: "Forbidden" }, { status: 403 });
  }
  return userOrResponse;
}