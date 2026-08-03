"use client";

import { useRouter } from "next/navigation";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  DEFAULT_PLAN_SELECTION,
  SignupAccountData,
  SignupPlanSelection,
  SignupStepId,
} from "./signupData";

const STORAGE_KEY = "mediflow-signup-flow";

interface PersistedState {
  account: SignupAccountData | null;
  emailVerified: boolean;
  accountId: string | null;
  plan: SignupPlanSelection;
}

interface SignupFlowContextValue extends PersistedState {
  setAccount: (account: SignupAccountData) => void;
  setEmailVerified: (verified: boolean) => void;
  setAccountId: (accountId: string) => void;
  setPlan: (plan: Partial<SignupPlanSelection>) => void;
  reset: () => void;
}

const SignupFlowContext = createContext<SignupFlowContextValue | null>(null);

function buildInitialState(
  initialPlan?: Partial<SignupPlanSelection>,
): PersistedState {
  return {
    account: null,
    emailVerified: false,
    accountId: null,
    plan: { ...DEFAULT_PLAN_SELECTION, ...initialPlan },
  };
}

export function SignupFlowProvider({
  children,
  initialPlan,
}: {
  children: ReactNode;
  initialPlan?: Partial<SignupPlanSelection>;
}) {
  const [state, setState] = useState<PersistedState>(() =>
    buildInitialState(initialPlan),
  );
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from sessionStorage once on mount (client-only).
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as PersistedState;
        // Deliberately deferred to after mount (not a lazy useState initializer)
        // so the server-rendered markup and the client's first paint always
        // match; restoring synchronously here would cause a hydration mismatch
        // whenever sessionStorage differs from the default state.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setState((prev) => ({ ...prev, ...parsed }));
      }
    } catch {
      // corrupt/blocked storage — proceed with in-memory defaults
    } finally {
      setHydrated(true);
    }
  }, []);

  // Persist on every change, once hydration has settled.
  useEffect(() => {
    if (!hydrated) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // storage unavailable — non-fatal, flow still works in-memory
    }
  }, [state, hydrated]);

  const value = useMemo<SignupFlowContextValue>(
    () => ({
      ...state,
      setAccount: (account) => setState((prev) => ({ ...prev, account })),
      setEmailVerified: (emailVerified) =>
        setState((prev) => ({ ...prev, emailVerified })),
      setAccountId: (accountId) =>
        setState((prev) => ({ ...prev, accountId })),
      setPlan: (planUpdate) =>
        setState((prev) => ({ ...prev, plan: { ...prev.plan, ...planUpdate } })),
      reset: () => {
        setState(buildInitialState());
        try {
          sessionStorage.removeItem(STORAGE_KEY);
        } catch {
          // ignore
        }
      },
    }),
    [state],
  );

  return (
    <SignupFlowContext.Provider value={value}>
      {children}
    </SignupFlowContext.Provider>
  );
}

export function useSignupFlow() {
  const ctx = useContext(SignupFlowContext);
  if (!ctx) {
    throw new Error("useSignupFlow must be used within a SignupFlowProvider");
  }
  return ctx;
}

const STEP_PATH: Record<SignupStepId, string> = {
  account: "/signup/account",
  verify: "/signup/verify",
  password: "/signup/password",
  plan: "/signup/plan",
};

/**
 * Redirects back to the earliest incomplete step if a user lands on a later
 * step without the required data from prior steps (e.g. a cold visit to
 * /signup/plan).
 */
export function useRequireSignupStep(step: SignupStepId) {
  const router = useRouter();
  const { account, emailVerified, accountId } = useSignupFlow();

  useEffect(() => {
    if (step === "verify" && !account) {
      router.replace(STEP_PATH.account);
    } else if (step === "password" && !emailVerified) {
      router.replace(STEP_PATH.verify);
    } else if (step === "plan" && !accountId) {
      router.replace(STEP_PATH.password);
    }
  }, [step, account, emailVerified, accountId, router]);
}
