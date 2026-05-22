import { Button } from "@/components/ui/button"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useState } from "react"

const Search = ({ onSearchSubmit, onResetClick, showResetButton }) => {
  const [text, setText] = useState("");

  return (
    <div className="w-full flex flex-col gap-3">
      <Field orientation="horizontal" className="w-full flex gap-2">
        <Input
          type="search"
          placeholder="Search by email..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{
            backgroundColor: '#f3f4f6',
            border: '1px solid #d1d5db',
            fontWeight: 'bold',
            fontSize: '14px',
            height: '50px',
            paddingLeft: '20px',
          }} 
        />
        <Button 
          onClick={() => onSearchSubmit(text)}
          style={{
            backgroundColor: '#3b82f6',
            color: '#fff',
            height: '50px',
            width: '100px',
            fontWeight: 'bold',
            fontSize: '14px',
          }}
        >
          Search
        </Button>
      

      {showResetButton && (
        <Button
          onClick={onResetClick}
          style={{
            backgroundColor: '#6b7280', 
            color: '#fff',
            height: '45px',
            width: '130px',
            fontWeight: 'bold',
            fontSize: '13px',
            marginTop: '5px',
          }}
        >
          Reset Search
        </Button>
      )}
      </Field>
    </div>
  );
};

export default Search;