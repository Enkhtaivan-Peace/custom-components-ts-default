import React, { useEffect, useState, useRef } from "react";
import { Title } from "components/ui/typography/typography";
import { useMultiplePanelCtx } from "pages/MultiplePanels/_context";
import { Flex } from "styles/globalLayout";
import { Padding10, Padding20 } from "styles/spacing";
import Department from "./Department";
import { deps } from "pages/MultiplePanels/departments";
const Departments = () => {
  const depsRef = useRef() as React.MutableRefObject<HTMLDivElement>;
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const { departments, updateDepartments } = useMultiplePanelCtx();

  useEffect(() => {
    updateDepartments!(deps!);
  }, []);

  //   useEffect(() => {
  //     const deps = depsRef.current.children[1];
  //     const chosenDep = deps.children[activeIndex];
  //     console.log(chosenDep);
  //     chosenDep?.classList.add("active");
  //   });
  return (
    <div ref={depsRef}>
      <Flex xCenter padding={Padding20}>
        <Title text="Хэлтэсүүд:" info />
      </Flex>
      <div className="deps">
        {departments!.length > 0 &&
          departments?.map((department: string, idx: number) => (
            <Department
              key={"dep-" + idx}
              department={department}
              id={idx}
              activeIndex={activeIndex}
            />
          ))}
      </div>
    </div>
  );
};

export default Departments;
