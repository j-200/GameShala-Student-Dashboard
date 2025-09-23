   import { Label } from './components/Label';  // Adjust path as needed (e.g., create a components folder)

   function App() {
     return (
       <div className="space-y-2">
         <Label htmlFor="username">Username</Label>
         <input id="username" type="text" className="border rounded px-2 py-1" />
       </div>
     );
   }

   export default App;
   