import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomePage } from "./components/HomePage";
import { ItemDetailPage } from "./components/ItemDetailPage";
import { AllSeafoodPage } from "./components/AllSeafoodPage";
import { EventsExpoPage } from "./components/EventsExpoPage";
import { EventDetailPage } from "./components/EventDetailPage";
import { CartPage } from "./components/CartPage";
import { CheckoutPage } from "./components/CheckoutPage";
import { ContactPage } from "./components/ContactPage";
import { AdminPage } from "./components/AdminPage";
import { AboutPage } from "./components/AboutPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: "product/:id", Component: ItemDetailPage },
      { path: "all-seafood", Component: AllSeafoodPage },
      { path: "events", Component: EventsExpoPage },
      { path: "events/:id", Component: EventDetailPage },
      { path: "cart", Component: CartPage },
      { path: "checkout", Component: CheckoutPage },
      { path: "contact", Component: ContactPage },
      { path: "about", Component: AboutPage },
      { path: "admin", Component: AdminPage },
      { path: "*", Component: HomePage },
    ],
  },
]);