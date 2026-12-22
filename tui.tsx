import { Plugin } from "@opencode/plugin/tui";
import { PromptFooter } from "./footer.tsx";

export default Plugin.define({id:"chat-metrics",setup(context) {
  const remove = context.ui.slot({replace:"prompt.footer",render: props =>
    <PromptFooter context={context} sessionID={props.sessionID} mode={props.mode} />});
  return () => { remove(); };
} });
