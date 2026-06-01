import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CreateTaskScreen } from '../screens/CreateTaskScreen';
import { EditTaskScreen } from '../screens/EditTaskScreen';
import { TaskDetailsScreen } from '../screens/TaskDetailsScreen';
import { TaskListScreen } from '../screens/TaskListScreen';
import { MainStackParamList } from './types';

const MainStack = createNativeStackNavigator<MainStackParamList>();

export function MainNavigator() {
  return (
    <MainStack.Navigator>
      <MainStack.Screen
        name="TaskList"
        component={TaskListScreen}
        options={{ headerShown: false }}
      />
      <MainStack.Screen
        name="CreateTask"
        component={CreateTaskScreen}
        options={{ title: 'New task' }}
      />
      <MainStack.Screen
        name="TaskDetails"
        component={TaskDetailsScreen}
        options={{ title: 'Task details' }}
      />
      <MainStack.Screen
        name="EditTask"
        component={EditTaskScreen}
        options={{ title: 'Edit task' }}
      />
    </MainStack.Navigator>
  );
}
