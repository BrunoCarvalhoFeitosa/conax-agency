
"use client";

import { menuItems } from "@/lib/data";

const HeaderMenu = () => {
  const handleScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();

    const sectionId = targetId.replace("#", "");
    const section = document.getElementById(sectionId);

    if (!section) {
      console.warn(`Section #${sectionId} não encontrada.`);
      return;
    }

    window.dispatchEvent(
      new CustomEvent("header:close-menu", {
        detail: {
          targetId: sectionId,
        },
      })
    );
  };

  return (
    <div className="w-full h-[70dvh] flex items-center bg-white">
      <div className="py-10 px-20 absolute mx-auto container">
        <ul className="grid md:grid-cols-2 gap-x-8">
          {menuItems.map((item, i) => {
            const targetId = item.link.replace("#", "");

            return (
              <li
                key={i}
                className="group py-1 flex items-start font-inter-tight text-xl md:text-4xl font-bold tracking-tighter text-black border-b overflow-hidden"
              >
                <a
                  href={`#${targetId}`}
                  onClick={(e) => handleScroll(e, targetId)}
                  className="relative w-full"
                >
                  {item.title}

                  <span className="-translate-x-full transition-transform duration-500 group-hover:translate-x-0 absolute inset-0 bg-[#E24A01]">
                    {item.title}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default HeaderMenu;
