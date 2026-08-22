import React from "react";
import {Tooltip} from "../../components/tooltip/Tooltip";
import ComponentDemo from "../ComponentsDemo";
// import PropsTable from "@/components/Personal/PropsTable";

const TooltipPage: React.FC = () => {
  const topCode = `<Tooltip text="Delete" position="top">
  <button>🗑️</button>
</Tooltip>`;

  const bottomCode = `<Tooltip text="Settings" position="bottom">
  <button>⚙️</button>
</Tooltip>`;

  const leftCode = `<Tooltip text="Edit" position="left">
  <button>✏️</button>
</Tooltip>`;

  const rightCode = `<Tooltip text="Search" position="right">
  <button>🔍</button>
</Tooltip>`;

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="mx-auto max-w-5xl">

        {/* Page Heading */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900">
            Tooltip
          </h1>

          <p className="mt-2 text-gray-600">
            A reusable tooltip component with different positions and styles.
          </p>
        </div>

        {/* Examples */}
        <div className="grid gap-6 md:grid-cols-2">

          {/* Top */}
          <ComponentDemo code={topCode}>
            <Tooltip text="Delete" position="top">
              <button className="rounded-lg bg-red-500 px-5 py-3 text-white transition hover:bg-red-600">
                🗑️ 
              </button>
            </Tooltip>
          </ComponentDemo>

          {/* Bottom */}
          <ComponentDemo code={bottomCode}>
            <Tooltip text="Settings" position="bottom">
              <button className="rounded-lg bg-blue-500 px-5 py-3 text-white transition hover:bg-blue-600">
                ⚙️ 
              </button>
            </Tooltip>
          </ComponentDemo>

          {/* Left */}
          <ComponentDemo code={leftCode}>
            <Tooltip text="Edit" position="left">
              <button className="rounded-lg bg-green-500 px-5 py-3 text-white transition hover:bg-green-600">
                ✏️ 
              </button>
            </Tooltip>
          </ComponentDemo>

          {/* Right */}
          <ComponentDemo code={rightCode}>
            <Tooltip text="Search" position="right">
              <button className="rounded-lg bg-purple-500 px-5 py-3 text-white transition hover:bg-purple-600">
                🔍 
              </button>
            </Tooltip>
          </ComponentDemo>

        </div>

      </div>
    </div>
  );
};

export default TooltipPage;