import { navbar } from "./components/navbar.js";
import { router } from "./router.js";

document.body.prepend(navbar());
router();