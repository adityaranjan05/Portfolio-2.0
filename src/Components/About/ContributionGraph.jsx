import { GitHubCalendar } from "react-github-calendar";
import { cloneElement } from "react";

const blues = ["#1B1D1F", "#1F4254", "#2C6F8F", "#5AA9CC", "#8FD3F4"];

export default function ContributionGraph() {
  return (
    <section className="rounded-lg border border-[#26292C] bg-[#0D0E0F] p-5 sm:p-6 max-w-[60vw]">
      <h3 className="font-display text-xl text-[#F4F7F8]">
        Open source and practice
      </h3>
      <p className="mt-1 mb-4 font-mono text-sm text-[#9AA4AA]">
        Public GitHub activity
      </p>

      <div className="overflow-x-auto">
        <GitHubCalendar
          username="adityaranjan05"
          colorScheme="dark"
          theme={{ dark: blues }}
          blockSize={13}
          blockMargin={4}
          blockRadius={3}
          fontSize={13}
          labels={{ totalCount: "{{count}} contributions in {{year}}" }}
          style={{ color: "#9AA4AA", fontFamily: "'JetBrains Mono', monospace" }}
          renderBlock={(block, activity) =>
            cloneElement(block, {}, (
              <title>{`${activity.count} contributions on ${activity.date}`}</title>
            ))
          }
        />
      </div>

      <a
        href="https://github.com/adityaranjan05"
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-block font-sans text-sm text-[#8FD3F4] underline underline-offset-4 hover:text-[#FF7A1A]"
      >
        View my GitHub profile
      </a>
    </section>
  );
}