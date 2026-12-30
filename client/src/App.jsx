import { Brand } from "./components/Brand.jsx";
import { AuthView } from "./views/AuthView.jsx";
import { DashboardView } from "./views/DashboardView.jsx";
import { useAuthViewModel } from "./viewmodels/useAuthViewModel.js";

export default function App() {
  const viewModel = useAuthViewModel();

  if (viewModel.loading)
    return (
      <div className="loading-page">
        <Brand />
        <div className="loading-indicator" role="status">
          <span className="spinner" />
          Restoring your secure session…
        </div>
      </div>
    );
  if (viewModel.user)
    return (
      <DashboardView
        user={viewModel.user}
        users={viewModel.users}
        usersLoading={viewModel.usersLoading}
        error={viewModel.error}
        onLogout={viewModel.logout}
        onRefreshUsers={viewModel.loadUsers}
      />
    );

  return (
    <AuthView
      mode={viewModel.mode}
      error={viewModel.error}
      submitting={viewModel.submitting}
      onSubmit={viewModel.submit}
      onToggleMode={viewModel.toggleMode}
    />
  );
}
