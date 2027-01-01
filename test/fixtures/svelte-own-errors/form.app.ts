import { toMcpApp } from "../../../src/svelte.js";
import Form from "../svelte-outcomes/Form.svelte";
import form from "../svelte-outcomes/form.app.js";

export default toMcpApp(Form, { ...form.config, actionErrors: false });
