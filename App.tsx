import React, { useRef, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

type Task = { id: string; title: string; done: boolean };

function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([
    {id: '1', title: 'Изучить компоненты', done: false},
    {id: '2', title: 'Настроить проект', done: true},
  ]);
  const nextId = useRef(3);
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const doneCount = tasks.filter(task => task.done).length;
  function addTask() {
    const name = title.trim();
    if (!name) {
      setError('Введите название задачи');
      return;
    }
    const task = {id: String(nextId.current++), title: name, done: false};
    setTasks(old => [task, ...old]);
    setTitle('');
    setError('');
  }
  function toggleTask(id: string) {
    setTasks(old => old.map(t => t.id === id ? {...t, done: !t.done} : t));
  }
  return <SafeAreaView style={s.screen}>
    <Text accessibilityRole="header" style={s.title}>Учебные задачи</Text>
    <View style={s.summary}>
      <Text style={s.white}>Выполнено: {doneCount} из {tasks.length}</Text>
      <View style={s.track}><View style={{backgroundColor:'#9ee9cf',height:6,
        width: tasks.length ? `${100*doneCount/tasks.length}%` : '0%'}} /></View>
    </View>
    <Text style={s.label}>Новая задача</Text>
    <TextInput value={title} accessibilityLabel="Название новой задачи"
      placeholder="Например, подготовить отчёт" placeholderTextColor="#59666c"
      style={s.field} onChangeText={value => { setTitle(value); setError(''); }}
      onSubmitEditing={addTask} returnKeyType="done" />
    {error ? <Text style={s.error} accessibilityRole="alert"
      accessibilityLiveRegion="polite">{error}</Text> : null}
    <Pressable onPress={addTask} accessibilityRole="button" style={s.button}>
      <Text style={s.white}>Добавить задачу</Text>
    </Pressable>
    <Text style={s.label}>Список задач</Text>
    <FlatList data={tasks} keyExtractor={task => task.id}
      keyboardShouldPersistTaps="handled" style={{flex:1}}
      ListEmptyComponent={<Text>Список пуст. Добавьте задачу.</Text>}
      renderItem={({item}) => <Pressable accessibilityRole="checkbox"
        accessibilityLabel={item.title} accessibilityState={{checked:item.done}}
        aria-checked={item.done} onPress={() => toggleTask(item.id)}
        style={[s.row,item.done && s.finished]}>
        <Text style={s.mark}>{item.done ? '✓' : '○'}</Text>
        <View style={{flex:1}}>
          <Text style={[s.name,item.done && s.crossed]}>{item.title}</Text>
          <Text style={s.status}>{item.done ? 'Выполнено' : 'В работе'}</Text>
        </View>
      </Pressable>} />
  </SafeAreaView>;
}

export default function App() {
  return <SafeAreaProvider><Tasks /></SafeAreaProvider>;
}
const s = StyleSheet.create({
  screen:{flex:1,backgroundColor:'#f3f6f7',paddingHorizontal:18},
  title:{fontSize:27,fontWeight:'700',color:'#17313b',marginVertical:16},
  summary:{padding:18,backgroundColor:'#153e4c',borderRadius:15},
  white:{fontSize:17,fontWeight:'600',color:'white'},
  track:{backgroundColor:'#57717e',borderRadius:4,overflow:'hidden',marginTop:12},
  label:{fontWeight:'600',fontSize:17,color:'#17313b',marginTop:18,marginBottom:10},
  field:{borderRadius:10,borderWidth:1,borderColor:'#77898f',padding:13,
    fontSize:16,color:'#102930',backgroundColor:'white'},
  error:{color:'#9b2020',marginTop:5},
  button:{backgroundColor:'#106550',padding:14,borderRadius:10,alignItems:'center',marginTop:10},
  row:{flexDirection:'row',padding:15,backgroundColor:'white',borderRadius:12,marginBottom:10},
  mark:{fontSize:22,color:'#106550',marginRight:12},
  name:{fontSize:17,fontWeight:'500',color:'#17313b'},
  crossed:{textDecorationLine:'line-through'},
  status:{fontSize:14,color:'#435c64',marginTop:4},
  finished:{backgroundColor:'#d6efe6'},
});
