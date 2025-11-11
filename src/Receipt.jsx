// const Receipt = () => {
//   return (
//     <div className="Container">
//       <div className="text-center mb-6">
//         <h2 className="text-2xl font-bold mb-2">PAYMENT RECEIPT</h2>
//         <p className="text-gray-600">
//           {new Date().toLocaleDateString()} {new Date().toLocaleTimeString()}
//         </p>
//       </div>
//       <table className=" table">
//         <thead className="talbe-head">
//           <tr>
//             <th>Discription</th>
//             <th>Amount</th>
//             <th>Category</th>
//           </tr>
//         </thead>
//         <tbody>
//           {list.map((expense) => (
//             <tr key={expense.id}>
//               <td>{expense.description}</td>
//               <td>{expense.amount}</td>
//               <td>{expense.category}</td>
//             </tr>
//           ))}
//         </tbody>
//         <tfoot>
//           <tr>
//             <td>Total</td>
//             <td>
//               $
//               {list
//                 .reduce((acc, expense) => expense.amount + acc, 0)
//                 .toFixed(2)}
//             </td>
//             <td></td>
//           </tr>
//         </tfoot>
//       </table>
//       <button
//         onClick={() => setShowReceipt(false)}
//         className="w-full btn btn-primary    px-6 py-2 rounded"
//       >
//         Print receipt
//       </button>
//     </div>
//   );
// };

// export default Receipt;
