import { Sandpack } from "@codesandbox/sandpack-react";
import { atomDark } from "@codesandbox/sandpack-themes";
import '../assets/editor.scss'

export default function Playground(props) {
  return (
    <Sandpack
      className={props.className}
      style={props.style}
      template="react"
      theme={atomDark}
      options={{
        showConsole: props.showConsole || false,
        showLineNumbers: true,
        wrapContent: true,
        editorHeight: props.style?.height || 'auto',
        showOpenInCodeSandbox: false
      }}
      customSetup={{
        dependencies: {
          react: "^18.2.0",
          "react-dom": "^18.2.0",
          primereact: "^10.8.0",
          primeicons: "^7.0.0",
          primeflex: "^3.3.1",
        },
      }}
      files={props.code}
    />
  );
}
