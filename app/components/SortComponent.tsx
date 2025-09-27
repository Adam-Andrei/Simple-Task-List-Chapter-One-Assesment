import { CircleIcon } from "@/components/ui/icon";
import { Radio, RadioGroup, RadioIcon, RadioIndicator, RadioLabel } from "@/components/ui/radio";
import { useState } from "react";

export default function SortComponent(props: any) {

  const [values, setValues] = useState('Todo');
  const { setSortBy } = props;
  
  const handleValueChange = (newValue:any) => {
    setValues(newValue);
    setSortBy(newValue)
  };

  return (
    <RadioGroup className="p-4 flex flex-row justify-center" value={values} onChange={handleValueChange}>
      <Radio value="Todo">
        <RadioIndicator>
          <RadioIcon as={CircleIcon}/>
        </RadioIndicator>
        <RadioLabel>Todo</RadioLabel>
      </Radio>
      <Radio value="Done">
        <RadioIndicator >
          <RadioIcon as={CircleIcon}/>
        </RadioIndicator>
        <RadioLabel>Done</RadioLabel>
      </Radio>
      <Radio value="All">
        <RadioIndicator >
          <RadioIcon as={CircleIcon}/>
        </RadioIndicator>
        <RadioLabel>All</RadioLabel>
      </Radio>
    </RadioGroup>
  )
}