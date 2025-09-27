import { Button, ButtonIcon } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox, CheckboxIcon, CheckboxIndicator } from "@/components/ui/checkbox";
import { Heading } from "@/components/ui/heading";
import { CheckIcon, TrashIcon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { View } from "react-native";

export default function CardComponent(props: any) {

  const { task, removeMe, checked } = props;
  
  const toComplete = () => {
    checked(!task.isComplete, task.id)
  }

  
  return (
    <Card className={`${task.isComplete ? 'bg-green-200' : 'bg-white'}`}>
      <View className=" flex flex-row items-center justify-between">
        <Checkbox 
          value={task.isComplete ? "checked" : "unchecked"}
          isChecked={task.isComplete}
          onChange={() => toComplete()}
        >
          <CheckboxIndicator>
            <CheckboxIcon as={CheckIcon}/>
          </CheckboxIndicator>
        </Checkbox>
        <View>
          <Heading className="text-center truncate w-48">
            {task.text ?? "No task ..."}
          </Heading>
          <Text className="text-center" size={"xs"}> {task.date ?? "No Date ..."}</Text>
        </View>
        <View>
          <Button onPress={() => removeMe(task.id)}>
            <ButtonIcon as={TrashIcon}/>
          </Button>
        </View>
      </View>
    </Card>
  );
}