import { useState } from 'react'
import './App.css'
import Trait from './components/Trait'
import Button from './components/Button'
import { useImmer } from 'use-immer'
import CharacterSelect from './components/CharacterSelect'

function App() {
  const [characterData, updateCharacterData] = useImmer({})
  const [currentIndex, setCurrentIndex] = useState(0)
  const [charSelectOpen, setCharSelectOpen] = useState(false)

  function PrintCharData() {
    console.log(characterData)
  }

  function ToggleCharSelect() {
    setCharSelectOpen(!charSelectOpen)
  }

  function SaveData() {
    localStorage.setItem(currentIndex, JSON.stringify(characterData))
  }

  function LoadData() {
    var loadedData = JSON.parse(localStorage.getItem(localStorage.key(currentIndex)))
    updateCharacterData(loadedData)
  }

  function NewData() {
    console.log(localStorage.length)
    console.log(currentIndex)
    setCurrentIndex(localStorage.length)
  }

  function UpdateTrait(path, value) {
    updateCharacterData(draft => {
      draft[path] = value
    })
  }

  function CharSelectTest(index) {
    setCurrentIndex(index)
    console.log(localStorage.getItem(localStorage.key(index)))
  }

  return (
    <>
      <div className="bg-slate-900 text-white h-screen p-1 md:p-2 lg:p-4">
        <div className="bg-slate-800 h-full rounded-xl px-2 py-1 md:px-4 md:py-2">
          <h1 className="text-4xl">Magebuilder</h1>
          <p><i>v0.1</i></p>
          <Button clickCallback={SaveData}>Save</Button>
          <Button clickCallback={ToggleCharSelect}>Open</Button>
          <Button clickCallback={NewData}>New</Button>
          <Button clickCallback={PrintCharData}>DebugLog</Button>
          {charSelectOpen ? <CharacterSelect charSelectCallback={CharSelectTest}/> : ""}
          <div className="border-2 border-slate-900 rounded-sm px-1">
            <input className="bg-slate-500 border-2 border-black rounded-sm px-1 m-1"/>
            <p className="text-4xl text-center">Attributes</p>
            <div className="flex flex-col md:flex-row justify-center divide-y-2 md:divide-y-0 md:divide-x-2 border-inherit">
              <div className="flex-1 border-inherit p-3 max-w-70">
                <p className="text-2xl text-center">Mental</p>
                <Trait name="Intelligence" data={characterData} callback={UpdateTrait}/>
                <Trait name="Wits" data={characterData} callback={UpdateTrait}/>
                <Trait name="Resolve" data={characterData} callback={UpdateTrait}/>
              </div>
              <div className="flex-1 border-inherit p-3 max-w-70">
                <p className="text-2xl text-center">Physical</p>
                <Trait name="Strength" data={characterData} callback={UpdateTrait}/>
                <Trait name="Dexterity" data={characterData} callback={UpdateTrait}/>
                <Trait name="Stamina" data={characterData} callback={UpdateTrait}/>
              </div>
              <div className="flex-1 border-inherit p-3 max-w-70">
                <p className="text-2xl text-center">Social</p>
                <Trait name="Presence" data={characterData} callback={UpdateTrait}/>
                <Trait name="Manipulation" data={characterData} callback={UpdateTrait}/>
                <Trait name="Composure" data={characterData} callback={UpdateTrait}/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
