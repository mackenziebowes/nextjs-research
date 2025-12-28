import Image from "next/image";

interface GridOneToFourProps {
  image: string;
  imageAlt: string;
}

/* Note: Why would we client side render markdown...? We can pre-parse it to HTML on save and export that. Whatever. */

export default function GridOneToFour(props: GridOneToFourProps) {
  const { image, imageAlt } = props;

  return (
    <div className="grid grid-cols-5 grid-rows-1 h-[50dvh]">
      <div className="col-span-1">
        <Image fill src={image} alt={imageAlt} />
      </div>
      <div className="prose col-start-2 -col-end-1">
        {/* Markdown goes here once we sort out client side rendering... *if* we do. */}
      </div>
    </div>
  );
}
