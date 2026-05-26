const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronStorage', {
  getStudentData: (studentId) => ipcRenderer.invoke('storage:getStudent', studentId),
  saveStudentData: (data) => ipcRenderer.invoke('storage:saveStudent', data),
  getAllStudents: () => ipcRenderer.invoke('storage:getAllStudents'),
  deleteStudentData: (studentId) => ipcRenderer.invoke('storage:deleteStudent', studentId),
});
