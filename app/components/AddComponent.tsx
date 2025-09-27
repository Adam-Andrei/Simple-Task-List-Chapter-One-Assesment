import { AddIcon } from "@/components/ui/icon";
import { Input, InputField, InputIcon, InputSlot } from "@/components/ui/input";
import moment from "moment";
import { useState } from "react";
import { View } from "react-native";
import { v4 as uuidv4 } from 'uuid';
import Task from "../types/task";

export default function AddComponent(props: any) {
  
  const [ text, setText ] = useState("");
  const { setComponent } = props

  const addComponent = () => {
    if(text.length > 0) {
      setComponent((component:any) => [...component, constructTask()])
    }
  }

  const constructTask = ():Task => {
    return {
      id: uuidv4(),
      text: text,
      date: moment().format("ddd, MMM D YYYY"),
      isComplete: false,
    };
  }

  return (
    <View className="p-4">
      <Input
        variant="rounded"
        size="md"
      >
        <InputField 
          placeholder="Add task here..."
          onChange={(e) => setText(e.nativeEvent.text)}
          value={text || ''}
        />
        <InputSlot className="pr-3" onPress={addComponent}>
          <InputIcon as={AddIcon}/>
        </InputSlot>
      </Input>
    </View>
  );
}