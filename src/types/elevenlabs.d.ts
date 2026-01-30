// ElevenLabs Convai Widget Type Declaration
declare namespace JSX {
  interface IntrinsicElements {
    'elevenlabs-convai': React.DetailedHTMLProps<
      React.HTMLAttributes<HTMLElement> & { 'agent-id': string },
      HTMLElement
    >;
  }
}
