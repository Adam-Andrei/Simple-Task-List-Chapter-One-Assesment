import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { useState } from "react";
import { View } from 'react-native';
import AddComponent from './components/AddComponent';
import ListComponent from './components/ListComponent';
import SortComponent from './components/SortComponent';
import Task from './types/task';

export default function Index() {

  const [task, setTask] = useState<Task[]>([]);
  const [sortBy, setSortBy] = useState("Todo")

  return (
    <VStack>
      <View
        className='mx-auto flex items-center justify-between p-4'
      >
        <Text size={"xl"}>Simple Task List</Text>
      </View>
      <AddComponent setComponent={setTask}/>
      <SortComponent setSortBy={setSortBy}/>
      <ListComponent list={task} setList={setTask} sortBy={sortBy}/>
    </VStack>
  );
}
