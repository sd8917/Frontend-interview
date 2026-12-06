import { useState, memo, useCallback } from "react";

// function Child({ count }: any) {
//     console.log("Child rendered !");
//     return <div>Count: {count}</div>;
// }

// const Child = memo(function Child({ count }: any) {
//     console.log("Child rendered");

//     return <>
//         <div>Count: {count}</div>

//     </>
// });

// export default function Parent() {
//     const [a, setA] = useState(0);
//     const [b, setB] = useState(0);

//     console.log("Parent rendered !")

//     return (
//         <>
//             <h1>Count of A : {a}</h1>
//             <Child count={a} />
//             <button onClick={() => setA(a + 1)}>Update A</button>
//             <h1>Count of B : {b}</h1>
//             <button onClick={() => setB(b + 1)}>Update B</button>
//         </>
//     );
// }


// Update to

// const Child = memo(function Child({ count }: any) {
//     console.log("Child rendered");
//     return <div>Count: {count}</div>;
// });



type ChildProps = {
    count: number;
    onUpdate: () => void;
};

const Child = memo(function Child({
    count,
    onUpdate
}: ChildProps) {
    console.log("Child rendered");

    return (
        <>
            <div>Child Count: {count}</div>

            <button onClick={onUpdate}>
                Update B from Child
            </button>
        </>
    );
});

export default function Parent() {
    const [a, setA] = useState(0);
    const [b, setB] = useState(0);

    const updateB = useCallback(() => {
        setB(prev => prev + 1);
    }, []);

    console.log("Parent rendered");

    return (
        <>
            <h1>Count A: {a}</h1>
            <h1>Count B: {b}</h1>

            <Child count={a} onUpdate={updateB} />

            <button onClick={() => setA(prev => prev + 1)}>
                Update A
            </button>

            <button onClick={updateB}>
                Update B
            </button>
        </>
    );
}