import './Pages.css'
import { Check } from 'lucide-react'
import { useState } from 'react'

export default function Pages() {
    const [checkedItems, setCheckedItems] = useState<boolean[]>([false, false, false, false, false])

    const pages = [
        { name: 'All Pages' },
        { name: 'Page 1' },
        { name: 'Page 2' },
        { name: 'Page 3' },
        { name: 'Page 4' },
    ]

    const handleCheckboxChange = (index: number) => {
        if (index === 0) {
            // If "All Pages" is clicked, toggle all checkboxes
            const allChecked = checkedItems.every(item => item)
            const newState = new Array(5).fill(!allChecked)
            setCheckedItems(newState)
        } else {
            // If individual page is clicked, toggle just that one
            const newCheckedItems = [...checkedItems]
            newCheckedItems[index] = !newCheckedItems[index]
            
            // Update "All Pages" checkbox based on whether all individual pages are checked
            const individualPagesChecked = newCheckedItems.slice(1).every(item => item)
            newCheckedItems[0] = individualPagesChecked
            
            setCheckedItems(newCheckedItems)
        }
    }

    return (
        
        <div className="pages">
            <div className="page-list">
                <ul>
            {pages.map((page, index) => (
                <li key={index} className="page-item">
                    <span className="page-name">{page.name}</span>
                    <div className="checkbox-container">
                        <input 
                            type="checkbox" 
                            className="page-checkbox"
                            checked={checkedItems[index]}
                            onChange={() => handleCheckboxChange(index)}
                        />
                        <Check className="lucide check-icon" size={16} />
                    </div>
                </li>
            ))}
                  </ul>
            <hr />
            <button className='done'>Done</button>
            </div>
        </div>

    )
}