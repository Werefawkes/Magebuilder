import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Trait from './components/Trait'
import Button from './components/Button'

function App() {
  const characterData = {
    attributes: {
      Mental: {},
      Physical: {},
      Social: {}
    }
  }

  function PrintCharData() {
    console.log(characterData)
  }

  function SaveData() {
    localStorage.setItem("test", JSON.stringify(characterData))
  }

  function LoadData() {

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
            <div class="flex flex-col w-sm md:flex-row justify-center divide-y-2 md:divide-x-2 border-inherit">
              <div class="flex-1 border-inherit p-3 max-w-70">
                <p class="text-2xl text-center">Mental</p>
                <Trait name="Intelligence" data={characterData.attributes.Mental}/>
                <Trait name="Wits" data={characterData.attributes.Mental}/>
                <Trait name="Resolve" data={characterData.attributes.Mental}/>
              </div>
              <div class="flex-1 border-inherit p-3 max-w-70">
                <p class="text-2xl text-center">Physical</p>
                <Trait name="Strength" data={characterData.attributes.Physical}/>
                <Trait name="Dexterity" data={characterData.attributes.Physical}/>
                <Trait name="Stamina" data={characterData.attributes.Physical}/>
              </div>
              <div class="flex-1 border-inherit p-3 max-w-70">
                <p class="text-2xl text-center">Social</p>
                <Trait name="Presence" data={characterData.attributes.Social}/>
                <Trait name="Manipulation" data={characterData.attributes.Social}/>
                <Trait name="Composure" data={characterData.attributes.Social}/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
