import Image from "next/image";

export default function Home() {
  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold text-center mb-6">
        Art Collection 🖌️
      </h1>

      <div className="grid sm:grid-cols-2 gap-6">

        <div className="bg-white p-4 rounded shadow text-center">
          <Image
            src="/art1.jpg"
            alt="Artwork 1"
            width={300}
            height={200}
            className="mx-auto rounded"
          />
          <h2 className="mt-2 font-semibold">Modern Art</h2>
        </div>

        <div className="bg-white p-4 rounded shadow text-center">
          <Image
            src="/art2.jpg"
            alt="Artwork 2"
            width={300}
            height={200}
            className="mx-auto rounded"
          />
          <h2 className="mt-2 font-semibold">Abstract Art</h2>
        </div>

      </div>

    </div>
  );
}