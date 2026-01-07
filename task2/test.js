/*function getUser(userId, callback) {
  setTimeout(() => {
    if (!userId) {
      return callback(new Error('User ID is required'));
    }
 
    callback(null, { id: userId, name: 'John Doe' });
  }, 1000);
}
 
function getTodos(userId, callback) {
  setTimeout(() => {
    if (!userId) {
      return callback(new Error('User ID is required to fetch todos'));
    }
 
    callback(null, [
      { id: 1, title: 'Learn ES6' },
      { id: 2, title: 'Build Todo App' }
    ]);
  }, 1000);
}*/
/*const getUser=async(userId,callback)=>{
   return new Promise((resolve,reject)=>{
    setTimeout(()=>{
if (!userId) {
      return callback(new Error('User ID is required to fetch todos'));
    }
 
    callback(null, [
      { id: 1, title: 'Learn ES6' },
      { id: 2, title: 'Build Todo App' }
    ]);
    },1000)
   })
}*/
/*const getTodos=async()=>{
    return new Promise((resolve,reject)=>{
        if (!userId) {
      return callback(new Error('User ID is required to fetch todos'));
    }
 
    callback(null, [
      { id: 1, title: 'Learn ES6' },
      { id: 2, title: 'Build Todo App' }
    ]);
    },1000).then(()=>{
        console.log(`promise resolved`)
    }).catch(()=>{
        console.log(`promise rejected`)
    })
}*/

const getUser = (userId) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!userId) return reject(new Error('User ID is required'));
      resolve({ id: userId, name: 'John Doe' });
    }, 1000);
  });

const getTodos = (userId) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!userId) return reject(new Error('User ID is required'));
      resolve([
        { id: 1, title: 'Learn ES6' },
        { id: 2, title: 'Build Todo App' }
      ]);
    }, 1000);
  });

getUser(1)
  .then(user => getTodos(user.id))
  .then(todos => console.log(todos))
  .catch(err => console.error(err.message));
