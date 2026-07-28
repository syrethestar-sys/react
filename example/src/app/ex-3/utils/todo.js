export function countDone(list) {
  return list.filter((todo) => todo.done).length;
}

export function countLeft(list) {
  return list.length - countDone(list);
}

export function summary(list){
  return  tasks · 2 done · 3 left"
}