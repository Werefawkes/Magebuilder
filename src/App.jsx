import { useState } from 'react'
import './App.css'
import Trait from './components/Trait'
import Button from './components/Button'
import { useImmer } from 'use-immer'
import CharacterSelect from './components/CharacterSelect'
import TextInput from './components/TextInput'

function App() {
  const [characterData, updateCharacterData] = useImmer({})
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectorOpen, setSelectorOpen] = useState(false)

  function PrintCharData() {
    console.log(characterData)
  }

  function SaveData() {
    localStorage.setItem(currentIndex, JSON.stringify(characterData))
  }

  function NewData() {
    setCurrentIndex(localStorage.length)
    updateCharacterData({})
  }

  function UpdateTrait(path, value) {
    updateCharacterData(draft => {
      draft[path] = value
    })
  }

  function CharSelect(index) {
    setCurrentIndex(index)
    setSelectorOpen(false)
    var loadedData = JSON.parse(localStorage.getItem(index))
    updateCharacterData(loadedData)
  }

  return (
    <>
      <div className="bg-slate-900 text-slate-50 min-h-screen p-1 md:p-2 lg:p-4">
        <div className="bg-slate-800 h-full rounded-xl px-2 py-1 md:px-4 md:py-2">
          <h1 className="text-4xl">Magebuilder</h1>
          <p><i>v0.1</i></p>
          <Button clickCallback={SaveData}>Save</Button>
          <Button clickCallback={() => setSelectorOpen(!selectorOpen)}>Open</Button>
          <Button clickCallback={NewData}>New</Button>
          <Button clickCallback={PrintCharData}>DebugLog</Button>
          {selectorOpen ? <CharacterSelect charSelectCallback={CharSelect}/> : ""}
          <div className="border-2 border-slate-900 rounded-sm px-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 justify-center justify-items-stretch items-stretch">
              <TextInput path="name" data={characterData} callback={UpdateTrait}>Shadow Name</TextInput>
              <TextInput path="virtue" data={characterData} callback={UpdateTrait}>Virtue</TextInput>
              <TextInput path="path" data={characterData} callback={UpdateTrait}>Path</TextInput>
              <TextInput path="player" data={characterData} callback={UpdateTrait}>Player</TextInput>
              <TextInput path="vice" data={characterData} callback={UpdateTrait}>Vice</TextInput>
              <TextInput path="order" data={characterData} callback={UpdateTrait}>Order</TextInput>
              <TextInput path="chronicle" data={characterData} callback={UpdateTrait}>Chronicle</TextInput>
              <TextInput path="concept" data={characterData} callback={UpdateTrait}>Concept</TextInput>
              <TextInput path="legacy" data={characterData} callback={UpdateTrait}>Legacy</TextInput>
            </div>
            <div className="border-inherit justify-center flex flex-wrap md:block">
              <div className='border-inherit'>
                <p className="text-2xl md:text-4xl text-center">Attributes</p>
                <div className="flex flex-col md:flex-row justify-center justify-items-center align-items-center divide-y-2 md:divide-y-0 md:divide-x-2 border-inherit">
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
              <div className='border-inherit'>
                <p className="text-2xl text-center">Skills</p>
                <div className="flex flex-col md:flex-row justify-center justify-items-center align-items-center divide-y-2 md:divide-y-0 md:divide-x-2 border-inherit">
                  <div className="flex-1 border-inherit p-3 max-w-70">
                    <p className="text-2xl text-center md:hidden">Mental</p>
                    <p className="text-center"><i>-3 unskilled</i></p>
                    <Trait name="Academics" data={characterData} callback={UpdateTrait}/>
                    <Trait name="Computer" data={characterData} callback={UpdateTrait}/>
                    <Trait name="Crafts" data={characterData} callback={UpdateTrait}/>
                    <Trait name="Investigation" data={characterData} callback={UpdateTrait}/>
                    <Trait name="Medicine" data={characterData} callback={UpdateTrait}/>
                    <Trait name="Occult" data={characterData} callback={UpdateTrait}/>
                    <Trait name="Politics" data={characterData} callback={UpdateTrait}/>
                    <Trait name="Science" data={characterData} callback={UpdateTrait}/>
                  </div>
                  <div className="flex-1 border-inherit p-3 max-w-70">
                    <p className="text-2xl text-center md:hidden">Physical</p>
                    <p className="text-center"><i>-1 unskilled</i></p>
                    <Trait name="Athletics" data={characterData} callback={UpdateTrait}/>
                    <Trait name="Brawl" data={characterData} callback={UpdateTrait}/>
                    <Trait name="Drive" data={characterData} callback={UpdateTrait}/>
                    <Trait name="Firearms" data={characterData} callback={UpdateTrait}/>
                    <Trait name="Larceny" data={characterData} callback={UpdateTrait}/>
                    <Trait name="Stealth" data={characterData} callback={UpdateTrait}/>
                    <Trait name="Survival" data={characterData} callback={UpdateTrait}/>
                    <Trait name="Weaponry" data={characterData} callback={UpdateTrait}/>
                  </div>
                  <div className="flex-1 border-inherit p-3 max-w-70">
                    <p className="text-2xl text-center md:hidden">Social</p>
                    <p className="text-center"><i>-1 unskilled</i></p>
                    <Trait name="Animal Ken" data={characterData} callback={UpdateTrait}/>
                    <Trait name="Empathy" data={characterData} callback={UpdateTrait}/>
                    <Trait name="Expression" data={characterData} callback={UpdateTrait}/>
                    <Trait name="Intimidation" data={characterData} callback={UpdateTrait}/>
                    <Trait name="Persuasion" data={characterData} callback={UpdateTrait}/>
                    <Trait name="Socialize" data={characterData} callback={UpdateTrait}/>
                    <Trait name="Streetwise" data={characterData} callback={UpdateTrait}/>
                    <Trait name="Subterfuge" data={characterData} callback={UpdateTrait}/>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
