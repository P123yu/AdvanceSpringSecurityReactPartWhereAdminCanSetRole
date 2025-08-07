// import React from 'react'

// function SelectRoles() {
//   return (
//     <div>SelectRoles</div>
//   )
// }

// export default SelectRoles

// import Multiselect from "multiselect-react-dropdown";
// import { useState } from "react";

// const MyComponent = () => {
//   const [options] = useState([
//     { name: "Option 1️⃣", id: 1 },
//     { name: "Option 2️⃣", id: 2 },
//   ]);

//   //   const [selectedValue, setSelectedValue] = useState([]);

//   const [selectedValue, setSelectedValue] = useState([options[0]]);

//   const onSelect = (selectedList, selectedItem) => {
//     console.log("Selected:", selectedItem);
//     console.log("selectedList:", selectedList);

//     setSelectedValue(selectedList);
//   };

//   console.log(options, "options");

//   const onRemove = (selectedList, removedItem) => {
//     console.log("Removed:", removedItem);
//     setSelectedValue(selectedList);
//   };

//   return (
//     <div>
//       <h2>Multiselect Dropdown</h2>
//       <Multiselect
//         options={options}
//         selectedValues={selectedValue}
//         onSelect={onSelect}
//         onRemove={onRemove}
//         displayValue="name"
//       />
//     </div>
//   );
// };

// export default MyComponent;

// import axios from "axios";
// import Multiselect from "multiselect-react-dropdown";
// import { useEffect, useState } from "react";

// const MyComponent = () => {
//   const [multiSelectFormat, setMultiSelectFormat] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost:8080/auth/get-users-list")
//       .then((res) => {
//         console.log("Response:", res);

//         console.log(res?.data?.data?.usersListDTO, "ddd");
//         // const users = res?.data?.data?.usersListDTO?.roles?.map((role, index) => ({
//         //   name: role,
//         //   id: index + 1,
//         // }));
//         // setMultiSelectFormat(users);
//         setMultiSelectFormat([]);
//       })
//       .catch((err) => {
//         console.error("Error fetching users:", err);
//       });
//   }, []);

//   //   const [options] = useState(multiSelectFormat);

//   const [options] = useState([
//     { name: "Option 1️⃣", id: 1 },
//     { name: "Option 2️⃣", id: 2 },
//   ]);

//   //   const [selectedValue, setSelectedValue] = useState([]);

//   const [selectedValue, setSelectedValue] = useState([options[0]]);

//   const onSelect = (selectedList, selectedItem) => {
//     console.log("Selected:", selectedItem);
//     console.log("selectedList:", selectedList);

//     setSelectedValue(selectedList);
//   };

//   console.log(options, "options");

//   const onRemove = (selectedList, removedItem) => {
//     console.log("Removed:", removedItem);
//     setSelectedValue(selectedList);
//   };

//   return (
//     <div>
//       <h2>Multiselect Dropdown</h2>
//       <Multiselect
//         options={options}
//         selectedValues={selectedValue}
//         onSelect={onSelect}
//         onRemove={onRemove}
//         displayValue="name"
//       />
//     </div>
//   );
// };

// export default MyComponent;

// import axios from "axios";
// import { useEffect, useState } from "react";

// const MyComponent = () => {
//   const [options, setOptions] = useState([]);
//   const [selectedValue, setSelectedValue] = useState([]);
//   const [totalRoles, setTotalRoles] = useState([]);
//   const [list, setList] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost:8080/auth/get-users-list")
//       .then((res) => {
//         const usersList = res?.data?.data?.usersListDTO || [];

//         setTotalRoles(res?.data?.data?.allRoles || []);

//         // // Collect all roles across all users
//         // const roleSet = new Set();
//         // usersList.forEach((user) => {
//         //   user.roles.forEach((role) => roleSet.add(role));
//         // });

//         // // Convert to unique options with ID
//         // const rolesArray = Array.from(roleSet);
//         // const formattedRoles = rolesArray.map((role, idx) => ({
//         //   name: role,
//         //   id: idx + 1,
//         // }));

//         // setOptions(formattedRoles);

//         const list = [];
//         usersList?.map((user) => {
//           const map = new Map();

//           const roleSet = new Set();
//           user.roles.forEach((role) => roleSet.add(role));

//           // Convert to unique options with ID
//           const rolesArray = Array.from(roleSet);
//           const formattedRoles = rolesArray.map((role, idx) => ({
//             name: role,
//             id: idx + 1,
//           }));
//           map.set(user.username, formattedRoles);
//           list.push(map);
//         });

//         console.log("List of roles:", list);
//         setList(list);

//         // // Pre-select first option if available
//         // if (formattedRoles.length > 0) {
//         //   setSelectedValue([formattedRoles[0]]);
//         // }
//       })
//       .catch((err) => {
//         console.error("Error fetching users:", err);
//       });
//   }, []);

//   const onSelect = (selectedList, selectedItem) => {
//     console.log("Selected:", selectedItem);
//     setSelectedValue(selectedList);
//   };

//   const onRemove = (selectedList, removedItem) => {
//     console.log("Removed:", removedItem);
//     setSelectedValue(selectedList);
//   };

//   return (
//     <div>
//       <h2>Multiselect Dropdown</h2>

//       <div className="div">
//         {list?.map((userMap, index) => {
//           console.log("User Map:", Array.from(userMap.entries())[0][0]);
//           <div key={index}>
//             {/* const [username, roles] = Array.from(userMap.entries())[0]; // Get */}
//             key & value return (
//             <li key={index}>
//               hello
//               <p>{Array.from(userMap.entries())[0][0]}</p>
//             </li>
//             );
//             {/* <Multiselect
//               options={totalRoles}
//               selectedValues={userMap.get("roles")}
//               onSelect={onSelect}
//               onRemove={onRemove}
//               displayValue="name"
//             /> */}
//           </div>;
//         })}
//       </div>
//       {/* <Multiselect
//         options={options}
//         selectedValues={selectedValue}
//         onSelect={onSelect}
//         onRemove={onRemove}
//         displayValue="name"
//       /> */}
//     </div>
//   );
// };

// export default MyComponent;

// import axios from "axios";
// import Multiselect from "multiselect-react-dropdown";
// import { useEffect, useState } from "react";
// import Modal from "react-modal";

// const customStyles = {
//   content: {
//     top: "50%",
//     left: "50%",
//     right: "auto",
//     bottom: "auto",
//     marginRight: "-50%",
//     transform: "translate(-50%, -50%)",
//   },
// };

// const SelectRoles = () => {
//   const [options, setOptions] = useState([]);
//   const [selectedValue, setSelectedValue] = useState([]);
//   const [totalRoles, setTotalRoles] = useState([]);
//   const [list, setList] = useState([]);
//   const [usernameStore, setUsernameStore] = useState("");

//   useEffect(() => {
//     axios
//       .get("http://localhost:8080/auth/get-users-list")
//       .then((res) => {
//         const usersList = res?.data?.data?.usersListDTO || [];
//         setTotalRoles(res?.data?.data?.allRoles || []);

//         const userRoleMapList = [];

//         usersList?.forEach((user) => {
//           const roleSet = new Set(user.roles);
//           const formattedRoles = Array.from(roleSet).map((role, idx) => ({
//             name: role,
//             id: idx + 1,
//           }));

//           const map = new Map();
//           map.set(user.username, formattedRoles);
//           userRoleMapList.push(map);
//         });

//         setList(userRoleMapList);
//       })
//       .catch((err) => {
//         console.error("Error fetching users:", err);
//       });
//   }, []);

//   console.log("List of roles:", list);

//   const [otherRoles, setOtherRoles] = useState([]);

//   useEffect(() => {
//     list.forEach((userMap) => {
//       if (usernameStore === "") return;

//       const [username, userRoles] = Array.from(userMap.entries())[0];

//       if (username === usernameStore) {
//         console.log("User Roles:", userRoles);
//         totalRoles.forEach((role) => {
//           if (!userRoles.some((userRole) => userRole === role)) {
//             let data = [
//               ...otherRoles,
//               { name: role, id: userRoles.length + 1 },
//             ];
//             setOtherRoles([data]);
//           }
//         });
//         setOptions(otherRoles);
//         setSelectedValue(userRoles);
//       }
//     });
//   }, [usernameStore]);

//   console.log("Other Roles:", otherRoles);

//   const onSelect = (selectedList, selectedItem) => {
//     console.log("Selected:", selectedItem);
//     setSelectedValue(selectedList);
//   };

//   const onRemove = (selectedList, removedItem) => {
//     console.log("Removed:", removedItem);
//     setSelectedValue(selectedList);
//   };

//   const [modalIsOpen, setIsOpen] = useState(false);

//   function openModal() {
//     setIsOpen(true);
//   }

//   //   function afterOpenModal() {
//   //     // references are now sync'd and can be accessed.
//   //     subtitle.style.color = '#f00';
//   //   }

//   function closeModal() {
//     setIsOpen(false);
//   }

//   console.log(totalRoles, "totalRoles");

//   return (
//     <div>
//       <h2>Multiselect Dropdown</h2>

//       <div className="div">
//         {list?.map((userMap, index) => {
//           const [username, userRoles] = Array.from(userMap.entries())[0];

//           return (
//             <div key={index} style={{ marginBottom: "20px" }}>
//               <div className="flex items-center space-x-10">
//                 <p>
//                   <strong>User:</strong> {username}
//                 </p>

//                 <p
//                   className="bg-blue-600 p-2 rounded-xl"
//                   onClick={() => {
//                     openModal();
//                     setUsernameStore(username);
//                   }}
//                 >
//                   Change Role{" "}
//                 </p>
//               </div>

//               <Modal
//                 isOpen={modalIsOpen}
//                 // onAfterOpen={afterOpenModal}
//                 onRequestClose={closeModal}
//                 style={customStyles}
//                 contentLabel="Example Modal"
//               >
//                 <button onClick={closeModal}>close</button>
//                 <div>I am a modal</div>

//                 <Multiselect
//                   options={options}
//                   selectedValues={selectedValue}
//                   onSelect={onSelect}
//                   onRemove={onRemove}
//                   displayValue="name"
//                 />
//               </Modal>

//               {/* <Multiselect
//                 options={totalRoles}
//                 selectedValues={userRoles}
//                 onSelect={onSelect}
//                 onRemove={onRemove}
//                 displayValue="name"
//               /> */}
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default SelectRoles;

import axios from "axios";
import Multiselect from "multiselect-react-dropdown";
import { useEffect, useState } from "react";
import Modal from "react-modal";

const customStyles = {
  content: {
    top: "50%",
    left: "50%",
    right: "auto",
    bottom: "auto",
    marginRight: "-50%",
    transform: "translate(-50%, -50%)",
  },
};

const SelectRoles = () => {
  const [options, setOptions] = useState([]);
  const [selectedValue, setSelectedValue] = useState([]);
  const [totalRoles, setTotalRoles] = useState([]);
  const [list, setList] = useState([]);
  const [usernameStore, setUsernameStore] = useState("");
  const [modalIsOpen, setIsOpen] = useState(false);

  useEffect(() => {
    axios
      .get("http://localhost:8080/auth/get-users-list")
      .then((res) => {
        const usersList = res?.data?.data?.usersListDTO || [];
        const allRoles = res?.data?.data?.allRoles || [];
        setTotalRoles(allRoles);

        const userRoleMapList = [];

        usersList.forEach((user) => {
          const roleSet = new Set(user.roles);
          const formattedRoles = Array.from(roleSet).map((role, idx) => ({
            name: role,
            id: idx + 1,
          }));

          const map = new Map();
          map.set(user.username, formattedRoles);
          userRoleMapList.push(map);
        });

        setList(userRoleMapList);
      })
      .catch((err) => {
        console.error("Error fetching users:", err);
      });
  }, []);

  useEffect(() => {
    if (!usernameStore) return;

    const userMap = list.find(
      (map) => Array.from(map.keys())[0] === usernameStore
    );

    if (!userMap) return;

    const [_, userRoles] = Array.from(userMap.entries())[0];
    setSelectedValue(userRoles);

    const userRoleNames = userRoles.map((r) => r.name);

    const filteredRoles = totalRoles
      .filter((role) => !userRoleNames.includes(role))
      .map((role, idx) => ({ name: role, id: idx + 100 })); // prevent ID conflict

    setOptions(filteredRoles);
  }, [usernameStore, totalRoles, list]);

  const onSelect = (selectedList, selectedItem) => {
    setSelectedValue(selectedList);

    const updatedOptions = options.filter(
      (opt) => opt.name !== selectedItem.name
    );
    setOptions(updatedOptions);
  };

  const onRemove = (selectedList, removedItem) => {
    setSelectedValue(selectedList);

    const updatedOptions = [...options, removedItem];
    setOptions(updatedOptions);
  };

  function openModal(username) {
    setUsernameStore(username);
    setIsOpen(true);
  }

  function closeModal() {
    setIsOpen(false);
    setUsernameStore("");
    setSelectedValue([]);
    setOptions([]);
  }

  console.log(selectedValue, "selectedValue ttt");

  const saveChangedRoleByAdmin = () => {
    axios
      .post(
        "http://localhost:8080/admin/change-role",
        {
          username: usernameStore,
          roles: selectedValue.map((role) => role.name),
        },
        {
          headers: {
            Authorization:
              "Bearer eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJidW50eUBnbWFpbCIsInVzZXJJZCI6IjUiLCJpYXQiOjE3NTQ1NTEyMDUsImV4cCI6MTc1NDU1MTgwNX0.TDuk3OCEVWXlPYCySsI8WddIq9X2TShYWEWbyvsJQgCw3x-LLZEB6gBrDnUTph3_Pu1kc0hp9FtfjYSEmkzDhw",
          },
        }
      )
      .then((response) => {
        console.log("Roles updated successfully:", response.data);
      })
      .catch((error) => {
        console.error("Error updating roles:", error);
      });
  };

  return (
    <div>
      <h2>Multiselect Dropdown</h2>

      <div className="div">
        {list?.map((userMap, index) => {
          const [username, userRoles] = Array.from(userMap.entries())[0];

          return (
            <div key={index} style={{ marginBottom: "20px" }}>
              <div className="flex items-center space-x-10">
                <p>
                  <strong>User:</strong> {username}
                </p>

                <button
                  className="bg-blue-600 text-white px-3 py-1 rounded-xl"
                  onClick={() => openModal(username)}
                >
                  Change Role
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <Modal
        isOpen={modalIsOpen}
        onRequestClose={closeModal}
        style={customStyles}
        contentLabel="Change User Roles"
      >
        <button onClick={closeModal}>Close</button>
        <h3>Change Roles for: {usernameStore}</h3>

        <Multiselect
          options={options}
          selectedValues={selectedValue}
          onSelect={onSelect}
          onRemove={onRemove}
          displayValue="name"
        />

        <button
          className="p-2 bg-blue-900 text-white rounded-xl text-md hover:cursor-pointer"
          onClick={saveChangedRoleByAdmin}
        >
          Save
        </button>
      </Modal>
    </div>
  );
};

export default SelectRoles;
