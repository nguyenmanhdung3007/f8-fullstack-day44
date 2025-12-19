import DefaultLayout from "./layouts/DefaultLayout";
import paths from "./configs/paths";

import Home from "./pages/Home";

import AuthLayout from "./layouts/AuthLayout";
import AuthLogin from "./pages/Auth/Login";
import AuthRegister from "./pages/Auth/Register";
import NoLayout from "./layouts/NoLayout";
import NotFound from "./pages/NotFound";

import { lazy } from "react";

// Lazy load
const PropKey = lazy(() => import("./pages/PropKey"));
const CounterPage = lazy(() => import("./pages/Counter"));
const TestError = lazy(() => import("./pages/TestError"));
const Sentry = lazy(() => import("./pages/Sentry"));

const routes = [
  {
    layout: DefaultLayout,
    children: [
      { path: paths.home, component: Home },

      { path: paths.propKey, component: PropKey },
      { path: paths.counter, component: CounterPage },
      { path: paths.testError, component: TestError },
      { path: paths.sentry, component: Sentry },
    ],
  },
  {
    layout: AuthLayout,
    children: [
      { path: paths.login, component: AuthLogin },
      { path: paths.register, component: AuthRegister },
    ],
  },
  {
    layout: NoLayout,
    children: [{ path: paths.notFound, component: NotFound }],
  },
];

export default routes;
