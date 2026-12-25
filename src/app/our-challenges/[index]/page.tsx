"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

import { OurChallenges } from "../../export";
import Footer from "../../components/footer";

export default function ChallengePage() {
  const params = useParams<{ index: string }>();
  const index = Number(params.index);

  const project = OurChallenges[index];

  if (!project) {
    return <div className="min-h-screen flex items-center justify-center">
      Project not found
    </div>;
  }



  return (
    <main className="w-full bg-white">

      <section className="relative xl:h-[80vh] lg:h-[80vh] md:h-[80vh] sm:h-[20vh] min-h-[350px] w-full overflow-hidden">

        <Image
          src={project.image}
          alt={project.title}
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="absolute inset-0 flex flex-col justify-end px-6 md:px-20 pb-16">

          <p className="text-xl tracking-[5px] uppercase text-orange-400 mb-4 font-semibold">
            Petra Oasis | Our Challenges
          </p>

          <h1 className="text-white text-2xl md:text-4xl font-semibold uppercase tracking-wide">
            {project.title}
          </h1>

        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-20 py-20 shadow-md rounded-lg my-4">

        <div className="grid md:grid-cols-12 gap-12 ">

          <div className="md:col-span-4">
            <p className="text-orange-500 uppercase tracking-[4px] text-sm font-semibold">
              0{index + 1} / Our Expertise
            </p>

            <h2 className="mt-5 text-3xl md:text-4xl font-semibold text-gray-900 leading-tight">
              Delivering Excellence Through Every Challenge.
            </h2>
          </div>

          <div className="md:col-span-8">
            <p className="text-gray-600 text-lg leading-9">
              {project.about}
            </p>
          </div>

        </div>

      </section>

      {project.projectimages?.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-16">

          <div className="mb-12">
            <p className="text-orange-500 uppercase tracking-[5px] text-sm font-semibold mb-3">
              Project Gallery
            </p>

            <div className="flex items-center gap-4">
              <div className="w-1.5 h-12 bg-orange-500 rounded-full" />

              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
                Project <span className="text-orange-500">Images</span>
              </h2>
            </div>

            <p className="text-gray-500 mt-4 text-base md:text-lg">
              Explore the project visuals and highlights of our work.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {project.projectimages.map((img, i) => (
              <div
                key={i}
                className="w-full h-[600px] overflow-hidden rounded-xl shadow-lg border"
              >
                <div className="w-full h-full relative">
                  <Image
                    src={img}
                    alt={`${project.title} image ${i + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>

        </section>
      )}


      {project.documents?.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 py-16">

          <div className="flex items-center gap-4">
              <div className="w-1.5 h-18 bg-orange-500 rounded-full  mb-4 " />

              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight">
                Project <span className="text-orange-500">Documents</span>
              </h2>
            </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {project.documents.map((pdf, i) => (
              <div
                key={i}
                className="w-full h-[600px] overflow-hidden rounded-xl shadow-lg border"
              >
                <iframe
                  src={pdf}
                  title={`${project.title} Document ${i + 1}`}
                  className="w-full h-full"
                />
              </div>
            ))}
          </div>

        </section>
      )}

      {project.scopeOfWork?.map((scope, scopeIndex: any) => (
        <section
          key={scopeIndex}
          className="max-w-7xl mx-auto px-6 md:px-20 py-12"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            {scope.type} <span className="text-orange-500">Scope of Work</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {scope.phases.map((phase, phaseIndex) => (
              <div
                key={phaseIndex}
                className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-6">
                  <span className="w-11 h-11 flex items-center justify-center rounded-lg bg-orange-100 text-orange-600 font-bold">
                    {String(phaseIndex + 1).padStart(2, "0")}
                  </span>

                  <h3 className="text-xl font-bold text-gray-900">
                    {phase.title}
                  </h3>
                </div>

                <ul className="space-y-4">
                  {phase.items.map((item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className="flex items-start gap-3 text-gray-600 leading-7"
                    >
                      <span className="text-orange-500 mt-1">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      ))}

      <section className="max-w-7xl mx-auto px-6 md:px-20 pb-20">
        <div className="border-t border-gray-200 pt-8 flex justify-between items-center">

          {index > 0 ? (
            <Link
              href={`/our-challenges/${index - 1}`}
              className="text-gray-700 hover:text-orange-500 transition"
            >
              ← Previous Challenge
            </Link>
          ) : <div />}

          {index < OurChallenges.length - 1 ? (
            <Link
              href={`/our-challenges/${index + 1}`}
              className="text-gray-700 hover:text-orange-500 transition"
            >
              Next Challenge →
            </Link>
          ) : <div />}

        </div>
      </section>

      <Footer />

    </main>
  );
}