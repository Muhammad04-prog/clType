import { useAtomValue, useSetAtom } from "jotai"
import { getLoadableAtom, deleteDataAtom } from "./atoms/todo.atom";


const Home = () => {
  const value = useAtomValue(getLoadableAtom)
  const deleteItem = useSetAtom(deleteDataAtom)

  if (value.state === "loading") {
    return <div>Loading...</div>
  }

  if (value.state === "hasError") {
    return <div>Ошибка: {String(value.error)}</div>
  }

  return (
    <div>
      {value.data?.map((e) => (
        <div key={e.id} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <h1>{e.name}</h1>
          <button onClick={() => deleteItem(e.id)}>Delete</button>
        </div>
      ))}
    </div>
  )
}

export default Home