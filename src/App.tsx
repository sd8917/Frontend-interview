import { useState } from "react";
import Modal from "./Modal";
import SearchExample from "./SearchExample";
import InfiniteScroll from "./InfiniteScrol";
import Parent from "./Child";


function App() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Parent />

      {/* <button onClick={() => setOpen(true)}>Open Modal</button> */}

      {/* {open && (
        <Modal>
          <h2>Hello from Portal!</h2>
          <button onClick={() => setOpen(false)}>Close</button>
        </Modal>
      )} */}

      {/* <SearchExample /> */}

      {/* <InfiniteScroll /> */}
    </>
  );
}

export default App;
