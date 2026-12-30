import { useCallback, useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getApiErrorMessage } from "../api/httpClient.js";
import { authModel } from "../models/authModel.js";
import { usersModel } from "../models/usersModel.js";
import { queryKeys } from "../query/queryKeys.js";

export function useAuthViewModel() {
  const queryClient = useQueryClient();
  const [mode, setMode] = useState("login");
  const [formError, setFormError] = useState("");
  const [sessionError, setSessionError] = useState("");

  const currentUserQuery = useQuery({
    queryKey: queryKeys.currentUser,
    queryFn: authModel.currentUser,
  });
  const currentUser = currentUserQuery.data;
  const usersQuery = useQuery({
    queryKey: queryKeys.users,
    queryFn: usersModel.list,
    enabled: Boolean(currentUser),
  });

  const expireSession = useCallback(
    (showMessage = true) => {
      queryClient.setQueryData(queryKeys.currentUser, null);
      queryClient.removeQueries({ queryKey: queryKeys.users, exact: true });
      setMode("login");
      setFormError("");
      setSessionError(
        showMessage ? "Your session expired. Please sign in again." : "",
      );
    },
    [queryClient],
  );

  useEffect(() => {
    function handleSessionRenewed(event) {
      queryClient.setQueryData(queryKeys.currentUser, (user) =>
        user ? { ...user, sessionExpiresAt: event.detail } : user,
      );
    }
    window.addEventListener("auth:session-renewed", handleSessionRenewed);
    return () =>
      window.removeEventListener("auth:session-renewed", handleSessionRenewed);
  }, [queryClient]);

  useEffect(() => {
    if (!currentUser?.sessionExpiresAt) return;
    const expiresAt = Date.parse(currentUser.sessionExpiresAt);
    if (!Number.isFinite(expiresAt)) return;
    const timeout = window.setTimeout(
      () => expireSession(),
      Math.max(expiresAt - Date.now(), 0),
    );
    return () => window.clearTimeout(timeout);
  }, [currentUser, expireSession]);

  useEffect(() => {
    if (currentUserQuery.error?.response?.status === 401 && currentUser)
      expireSession();
  }, [currentUser, currentUserQuery.error, expireSession]);

  useEffect(() => {
    if (usersQuery.error?.response?.status === 401) expireSession();
  }, [usersQuery.error, expireSession]);

  const authMutation = useMutation({
    mutationFn: ({ action, credentials }) =>
      authModel[action](credentials),
    onSuccess: (user) => {
      queryClient.setQueryData(queryKeys.currentUser, user);
      setFormError("");
      setSessionError("");
      return queryClient.invalidateQueries({ queryKey: queryKeys.users });
    },
  });

  const logoutMutation = useMutation({
    mutationFn: authModel.logout,
    onSuccess: () => expireSession(false),
  });

  async function submit(event) {
    event.preventDefault();
    setFormError("");
    setSessionError("");
    try {
      const credentials = Object.fromEntries(new FormData(event.target));
      credentials.email = credentials.email.trim().toLowerCase();
      await authMutation.mutateAsync({ action: mode, credentials });
    } catch (error) {
      setFormError(getApiErrorMessage(error));
    }
  }

  async function logout() {
    setFormError("");
    try {
      await logoutMutation.mutateAsync();
    } catch (error) {
      setFormError(getApiErrorMessage(error));
    }
  }

  function toggleMode() {
    setMode((current) => (current === "login" ? "register" : "login"));
    setFormError("");
    setSessionError("");
  }

  const currentUserError =
    currentUserQuery.error?.response?.status === 401
      ? ""
      : currentUserQuery.error
        ? getApiErrorMessage(currentUserQuery.error)
        : "";
  const usersError =
    usersQuery.error?.response?.status === 401
      ? ""
      : usersQuery.error
        ? getApiErrorMessage(usersQuery.error)
        : "";

  return {
    user: currentUser,
    loading: currentUserQuery.isPending,
    submitting: authMutation.isPending,
    users: usersQuery.data ?? [],
    usersLoading: usersQuery.isFetching,
    mode,
    error: formError || sessionError || usersError || currentUserError,
    submit,
    logout,
    loadUsers: () => usersQuery.refetch(),
    toggleMode,
  };
}
