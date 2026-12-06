interface IntroHeadingProps {
  title: string;
}

const IntroHeading = ({ title }: IntroHeadingProps) => {
  return (
    <h1
      key={title}
      className="animate-drop-in-left text-3xl font-semibold self-start font-carter text-dark-brown/90"
      dangerouslySetInnerHTML={{ __html: title }}
    />
  );
};

export default IntroHeading;