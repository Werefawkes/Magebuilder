import { useState } from 'react'
import './App.css'
import Trait from './components/Trait'
import Button from './components/Button'
import { useImmer } from 'use-immer'

function App() {
  const [characterData, updateCharacterData] = useImmer({})

  function PrintCharData() {
    console.log(characterData)
  }

  function SaveData() {
    localStorage.setItem("test", JSON.stringify(characterData))
  }

  function LoadData() {
    var loadedData = JSON.parse(localStorage.getItem("test"))
    updateCharacterData(loadedData)
  }

  function UpdateTrait(path, value) {
    updateCharacterData(draft => {
      draft[path] = value
    })
  }

  return (
    <>
      <div class="bg-slate-900 text-white h-screen p-1 md:p-2 lg:p-4">
        <div class="bg-slate-800 h-full rounded-xl px-2 py-1 md:px-4 md:py-2">
          <h1 class="text-4xl">Magebuilder</h1>
          <input class="bg-slate-500 border-2 border-black rounded-sm px-1 m-1"/>
          <Button clickCallback={PrintCharData}>Log</Button>
          <Button clickCallback={SaveData}>Save</Button>
          <Button clickCallback={LoadData}>Load</Button>
          <div class="border-2 border-slate-900 rounded-sm px-1">
            <p class="text-4xl text-center">Attributes</p>
            <div class="flex flex-col md:flex-row justify-center divide-y-2 md:divide-y-0 md:divide-x-2 border-inherit">
              <div class="flex-1 border-inherit p-3 max-w-70">
                <p class="text-2xl text-center">Mental</p>
                <Trait name="Intelligence" data={characterData} callback={UpdateTrait}/>
                <Trait name="Wits" data={characterData} callback={UpdateTrait}/>
                <Trait name="Resolve" data={characterData} callback={UpdateTrait}/>
              </div>
              <div class="flex-1 border-inherit p-3 max-w-70">
                <p class="text-2xl text-center">Physical</p>
                <Trait name="Strength" data={characterData} callback={UpdateTrait}/>
                <Trait name="Dexterity" data={characterData} callback={UpdateTrait}/>
                <Trait name="Stamina" data={characterData} callback={UpdateTrait}/>
              </div>
              <div class="flex-1 border-inherit p-3 max-w-70">
                <p class="text-2xl text-center">Social</p>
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
