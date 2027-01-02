"use client";

import { useActionState } from "react";
import { updateProfileAction } from "@/app/(require-user)/user/settings/action";
import { ProfileFormProps } from "@/types/user";
import { actionResponse } from "@/lib/validation/form";
import { MutedText } from "../typography";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";

const initialState: actionResponse = {
  success: false,
  message: null,
  error: null,
  errors: undefined,
};

export function ProfileForm({ user }: ProfileFormProps) {
  const [state, formAction, isPending] = useActionState(
    updateProfileAction,
    initialState,
  );

  return (
    <form
      action={formAction}
      className="space-y-4 w-full max-w-md bg-card text-card-foreground p-6 rounded-xl border border-border shadow-sm"
    >
      <div>
        <Label
          htmlFor="phone"
          className="block text-xs font-semibold text-foreground mb-1"
        >
          Phone
        </Label>
        <Input
          id="phone"
          name="phone"
          type="tel"
          defaultValue={user?.phone || ""}
          className="w-full px-3 py-2 text-sm bg-background text-foreground border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring transition-all placeholder:text-muted-foreground"
          placeholder="+90 5XX XXX XX XX"
        />
        {state.errors?.phone?.[0] && (
          <MutedText className="text-destructive text-xs mt-1">
            {state.errors.phone[0]}
          </MutedText>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label
            htmlFor="city"
            className="block text-xs font-semibold text-foreground mb-1"
          >
            City
          </Label>
          <Input
            id="city"
            name="city"
            type="text"
            defaultValue={user?.city || ""}
            className="w-full px-3 py-2 text-sm bg-background text-foreground border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring transition-all placeholder:text-muted-foreground"
            placeholder="Istanbul"
          />
          {state.errors?.city?.[0] && (
            <MutedText className="text-destructive text-xs mt-1">
              {state.errors.city[0]}
            </MutedText>
          )}
        </div>

        <div>
          <Label
            htmlFor="postalCode"
            className="block text-xs font-semibold text-foreground mb-1"
          >
            Postal Code
          </Label>
          <Input
            id="postalCode"
            name="postalCode"
            type="text"
            defaultValue={user?.postalCode || ""}
            className="w-full px-3 py-2 text-sm bg-background text-foreground border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring transition-all placeholder:text-muted-foreground"
            placeholder="34710"
          />
          {state.errors?.postalCode?.[0] && (
            <MutedText className="text-destructive text-xs mt-1">
              {state.errors.postalCode[0]}
            </MutedText>
          )}
        </div>
      </div>

      <div>
        <Label
          htmlFor="country"
          className="block text-xs font-semibold text-foreground mb-1"
        >
          Country
        </Label>
        <Input
          id="country"
          name="country"
          type="text"
          defaultValue={user?.country || "TR"}
          className="w-full px-3 py-2 text-sm bg-background text-foreground border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring transition-all placeholder:text-muted-foreground"
          placeholder="TR"
        />
        {state.errors?.country?.[0] && (
          <MutedText className="text-destructive text-xs mt-1">
            {state.errors.country[0]}
          </MutedText>
        )}
      </div>

      <div>
        <Label
          htmlFor="line1"
          className="block text-xs font-semibold text-foreground mb-1"
        >
          Address
        </Label>
        <Textarea
          id="line1"
          name="line1"
          rows={3}
          defaultValue={user?.line1 || ""}
          className="w-full px-3 py-2 text-sm bg-background text-foreground border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring transition-all placeholder:text-muted-foreground"
          placeholder="Street address, apartment, suite, etc."
        />
        {state.errors?.line1?.[0] && (
          <MutedText className="text-destructive text-xs mt-1">
            {state.errors.line1[0]}
          </MutedText>
        )}
      </div>

      {state.error && !state.errors && (
        <div className="p-3 text-xs bg-destructive/10 text-destructive border border-destructive/20 rounded-lg">
          {state.error}
        </div>
      )}

      {state.success && (
        <div className="p-3 text-xs bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 rounded-lg">
          {state.message}
        </div>
      )}

      <Button
        type="submit"
        disabled={isPending}
        className="w-full font-medium text-sm py-2.5 rounded-lg transition-colors"
      >
        {isPending ? "Saving..." : "Save"}
      </Button>
    </form>
  );
}