

import { VStack } from '@/components/ui/vstack';
import { ScrollView, View } from 'react-native';
import Task from '../types/task';
import CardComponent from './CardComponent';

export default function Index(props: any) {
    
  const { list, setList, sortBy} = props;

  const removeFromList = (id:string) => {
    setList((list:any) => list.filter((item:any) => item.id !== id));
  }

  const isTicked = (value: boolean, id: string) => {
    const result = list.map((e:Task) => (e.id === id ? {...e, isComplete: value} : e))
    setList(result)
  }

  return (
    <ScrollView>
      <VStack className='p-4'>
        {
          list.filter((element:Task) => {
            switch(sortBy) {
              case "Todo":
                return !element.isComplete
              case "Done":
                return element.isComplete
              default:
                return element
            }
          }).map((element:any,indx:number) => {
            return (
              <View key={indx} className="mb-4">
                <CardComponent task={element} removeMe={removeFromList} checked={isTicked}/>
              </View>
            );
          })
        }
      </VStack>
    </ScrollView>
  );
}
