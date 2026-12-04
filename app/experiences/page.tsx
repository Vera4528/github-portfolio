import Image from "next/image";
export default function Experiences() {
  const experiences = [
    {
      title: "MakerLab Assistant",
      organization: "College of Information Science | University of Arizona",
      supervisor: "Peter Jansen, PhD",
      date: "Sep 2025 – Dec 2025",
      location: "Tucson, AZ",
      points: [
        "Provided individual technical guidance to over 40 students using Arduino systems, laser cutters, and 3D printers, supporting the successful completion of diverse fabrication projects.",
        "Created and enforced protocols for safe and effective equipment use, resulting in zero incidents of user error and consistent adherence to lab safety guidelines."
      ]
    },
    {
      title: "Lab Technician",
      organization: "Zhongguo Xiong Lab | College of Agriculture & Life Sciences",
      date: "Sep 2022 – Sep 2025",
      location: "Tucson, AZ",
      points: [
        "Designed and executed over 15 experiments, including data collection and interpretation.",
        "Streamlined viral RNA/DNA sequence processing and documentation workflows to produce consistently reproducible results.",
        "Identified gaps in data organization and communication, implementing administrative and engineering controls to improve clarity and project continuity."
      ]
    },
    {
      title: "Coding Captain",
      organization: "CRUSH 1011 Robotics Team",
      date: "Sonoran Science Academy | Sep 2021 - May 2023",
      location: "",
      points: [
        "Led the robotics team's coding efforts, collaborating with team members to develop and maintain software for competition robots.",
        "Worked on embedded systems testing, evaluating robot hardware and software interactions to identify issues and ensure reliable functionality.",
        "Collaborated with mechanical and electrical team members to troubleshoot technical problems and support successful robot operation."
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white px-8 py-24 dark:bg-black">

      {/* Page Heading */}
      <div className="mx-auto mb-20 w-full max-w-5xl">
        <h1 className="text-5xl font-semibold tracking-tight text-black md:text-6xl dark:text-zinc-50">
          Experiences
        </h1>

      </div>

      {/* Project Banner */}
      
          <div className="relative h-[300px] w-full overflow-hidden rounded-3xl border border-zinc-200/50 dark:border-zinc-800/50">
              <Image
              src="/github-portfolio/images/composition.svg"
              alt="Projects banner"
              fill
              priority
              className="object-cover"
              />
          </div>

      {/* Vertical Timeline */}
      <div className="mx-auto w-full max-w-5xl pt-8">

        <div className="relative border-l border-zinc-300 dark:border-zinc-700">

          {experiences.map((experience, index) => (
            <div
              key={index}
              className="relative mb-20 pl-8 last:mb-0 md:pl-12"
            >

              {/* Timeline Marker */}
              <div className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-zinc-900 bg-white dark:border-zinc-100 dark:bg-black" />

              {/* Experience Content */}
              <div className="flex flex-col gap-5">

                {/* Date */}
                <p className="text-sm font-medium tracking-wide text-zinc-500 dark:text-zinc-400">
                  {experience.date}
                </p>

                {/* Title and Organization */}
                <div className="flex flex-col gap-2">
                  <h2 className="text-2xl font-semibold tracking-tight text-black md:text-3xl dark:text-zinc-50">
                    {experience.title}
                  </h2>

                  <p className="text-base font-medium text-zinc-700 dark:text-zinc-300">
                    {experience.organization}
                  </p>

                  {experience.supervisor && (
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      Supervisor: {experience.supervisor}
                    </p>
                  )}

                  {experience.location && (
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      {experience.location}
                    </p>
                  )}
                </div>

                {/* Responsibilities */}
                <ul className="flex max-w-3xl flex-col gap-3">
                  {experience.points.map((point, pointIndex) => (
                    <li
                      key={pointIndex}
                      className="flex gap-3 text-base leading-7 text-zinc-600 dark:text-zinc-400"
                    >
                      <span className="mt-0.5 text-zinc-400">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}
