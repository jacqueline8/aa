import ComponentsExample from "../components/react-concepts.tsx/ComponentsExample";
import EventsExample from "../components/react-concepts.tsx/EventsExample";
import HooksExample from "../components/react-concepts.tsx/HookExample";
import PropsExample from "../components/react-concepts.tsx/PropsExample";
import PropTypesExample from "../components/react-concepts.tsx/PropTypesExample";
import ProjectStructure from "../components/react-concepts.tsx/ProyectStructure";
import RouterExample from "../components/react-concepts.tsx/RouterExample";

export default function ReactConcepts() {
  return (
    <div style={{ maxWidth: 800, margin: '0 auto', lineHeight: 1.6 }}>
      <h1>Conceptos de React</h1>
      <p>Esta página explica los conceptos clave de React usando ejemplos reales.</p>
      <hr />
      <ProjectStructure />
      <ComponentsExample />
      <PropsExample />
      <PropTypesExample />
      <EventsExample />
      <HooksExample />
      <RouterExample />
      {/* <HooksDeepDive /> */}
    </div>
  )
}