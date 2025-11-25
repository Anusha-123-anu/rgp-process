// import React, { useState, useCallback, useMemo } from 'react'
// import './App.css'

// // Counter for generating unique IDs for new material rows
// let globalRowId = 0

// // Single MaterialRow component
// const MaterialRow = React.memo(({ item, updateItem, deleteItem }) => {
//     const handleChange = (e) => {
//         const { name, value, type, checked } = e.target
//         const newValue = type === 'checkbox' || type === 'radio' ? checked : value
//         updateItem(item.id, name, newValue)
//     }

//     return (
//         <div className="material-row">
//             <div className="cell m-col"><input type="checkbox" name="mChecked" checked={item.mChecked} onChange={handleChange} /></div>
//             <div className="cell t-col"><input type="radio" name="tSelected" checked={item.tSelected} onChange={handleChange} /></div>
//             <div className="cell code-col"><input type="text" name="materialCode" value={item.materialCode} onChange={handleChange} /></div>
//             <div className="cell desc-col"><input type="text" name="materialDescription" value={item.materialDescription} onChange={handleChange} /></div>
//             <div className="cell qty-col"><input type="number" name="quantity" value={item.quantity} min="1" onChange={handleChange} /></div>
//             <div className="cell uom-col"><select name="uom" value={item.uom} onChange={handleChange}><option>PC</option><option>KG</option><option>EA</option></select></div>
//             <div className="cell val-col"><input type="text" name="approxValue" value={item.approxValue} onChange={handleChange} /></div>
//             <div className="cell action-col"><button className="del-btn" onClick={() => deleteItem(item.id)}>Del</button></div>
//         </div>
//     )
// })

// export default function App() {
//     const [currentPage, setCurrentPage] = useState('selection')
//     const [gatePassType, setGatePassType] = useState('RGP')
//     const [formHeader, setFormHeader] = useState({ plant: '', vendor: '', place: '', department: '', requisitioner: '' })
//     const [materialItems, setMaterialItems] = useState([])
//     const [showModal, setShowModal] = useState(false)

//     const createNewItem = () => ({ id: ++globalRowId, mChecked: false, tSelected: false, materialCode: `MAT-${globalRowId}`, materialDescription: '', quantity: 1, uom: 'PC', approxValue: '0.00', remarks: '' })

//     const handleProceed = () => {
//         if (materialItems.length === 0) setMaterialItems([createNewItem()])
//         setCurrentPage('form')
//     }

//     const handleHeaderChange = useCallback((e) => {
//         const { id, value } = e.target
//         setFormHeader(prev => ({ ...prev, [id]: value }))
//     }, [])

//     const updateItem = useCallback((id, name, value) => {
//         setMaterialItems(prev => prev.map(it => it.id === id ? { ...it, [name]: value } : it))
//     }, [])

//     const addRow = useCallback(() => setMaterialItems(prev => [...prev, createNewItem()]), [])
//     const deleteRow = useCallback((id) => setMaterialItems(prev => { const out = prev.filter(p => p.id !== id); return out.length ? out : [createNewItem()] }), [])

//     const handleSubmit = async () => {
//         const payload = { header: { ...formHeader, gatePassType }, items: materialItems.map(({ id, ...rest }) => rest) }
//         try {
//             const res = await fetch('http://localhost:4000/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
//             const data = await res.json()
//             setShowModal(true)
//             console.log('Server response', data)
//         } catch (err) {
//             alert('Failed to send to server: ' + err.message)
//         }
//     }

//     const pageTitle = useMemo(() => gatePassType === 'RGP' ? 'Returnable Gate Pass (RGP) Form' : 'Non Returnable Gate Pass (NRGP) Form', [gatePassType])

//     const SelectionPage = (
//         <div className="center-page">
//             <div className="card selection-card">
//                 <h2>RGP Process</h2>
//                 <div className="options">
//                     <label className="option"><input type="radio" name="gp" value="RGP" checked={gatePassType==='RGP'} onChange={()=>setGatePassType('RGP')} /> <span>Returnable gate pass</span></label>
//                     <label className="option"><input type="radio" name="gp" value="NRGP" checked={gatePassType==='NRGP'} onChange={()=>setGatePassType('NRGP')} /> <span>Non returnable gate pass</span></label>
//                 </div>
//                 <div style={{marginTop:14}}><button className="continue-btn" onClick={handleProceed}>Continue</button></div>
//             </div>
//         </div>
//     )

//     const GatePassForm = (
//         <div className="form-wrap">
//             <h1>{pageTitle}</h1>
//             <div className="card header-card">
//                 <div className="header-form">
//                     <label htmlFor="plant">Plant</label>
//                     <select id="plant" value={formHeader.plant} onChange={handleHeaderChange} className="small-select"><option value=""> </option><option>Plant A</option><option>Plant B</option></select>

//                     <label htmlFor="vendor">Vendor</label>
//                     <input id="vendor" value={formHeader.vendor} onChange={handleHeaderChange} />

//                     <label htmlFor="place">Place</label>
//                     <input id="place" value={formHeader.place} onChange={handleHeaderChange} />

//                     <label htmlFor="department">Department</label>
//                     <input id="department" value={formHeader.department} onChange={handleHeaderChange} />

//                     <label htmlFor="requisitioner">Requisitioner</label>
//                     <input id="requisitioner" value={formHeader.requisitioner} onChange={handleHeaderChange} />
//                 </div>
//             </div>

//             <div className="card table-card">
//                 <div className="table-header"><div className="th m-col">M</div><div className="th t-col">T</div><div className="th code-col">Material code</div><div className="th desc-col">Material Description</div><div className="th qty-col">Qty</div><div className="th uom-col">Uom</div><div className="th val-col">Approx Value</div><div className="th action-col">Actions</div></div>
//                 <div className="table-body">{materialItems.map(item => <MaterialRow key={item.id} item={item} updateItem={updateItem} deleteItem={deleteRow} />)}</div>
//                 <div className="table-footer">
//                   <div class="button-group">
//                    <button class="add-btn">Add Material Item</button>
//                         <button class="save-btn">Save Gate Pass</button>
//             </div>


//             <div style={{marginTop:12}}><button className="link-back" onClick={() => setCurrentPage('selection')}>&larr; Back to Selection</button></div>

//             {showModal && (<div className="modal"><div className="modal-content"><h3>Success</h3><p>Gate Pass submitted successfully.</p><button onClick={() => setShowModal(false)}>Close</button></div></div>)}
//         </div>
//     )

//     return (
//         <div className="app-root">
//             <div className="container">
//                 {currentPage === 'selection' ? SelectionPage : GatePassForm}
//             </div>
//         </div>
//     )
// }


import React, { useState, useCallback, useMemo } from 'react'
import './App.css'

let globalRowId = 0

const MaterialRow = React.memo(({ item, updateItem, deleteItem }) => {
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target
        const newValue = type === 'checkbox' || type === 'radio' ? checked : value
        updateItem(item.id, name, newValue)
    }

    return (
        <div className="material-row">
            <div className="cell m-col"><input type="checkbox" name="mChecked" checked={item.mChecked} onChange={handleChange} /></div>
            <div className="cell t-col"><input type="radio" name="tSelected" checked={item.tSelected} onChange={handleChange} /></div>
            <div className="cell code-col"><input type="text" name="materialCode" value={item.materialCode} onChange={handleChange} /></div>
            <div className="cell desc-col"><input type="text" name="materialDescription" value={item.materialDescription} onChange={handleChange} /></div>
            <div className="cell qty-col"><input type="number" name="quantity" value={item.quantity} min="1" onChange={handleChange} /></div>
            <div className="cell uom-col">
                <select name="uom" value={item.uom} onChange={handleChange}>
                    <option>PC</option>
                    <option>KG</option>
                    <option>EA</option>
                </select>
            </div>
            <div className="cell val-col"><input type="text" name="approxValue" value={item.approxValue} onChange={handleChange} /></div>
            <div className="cell action-col"><button className="del-btn" onClick={() => deleteItem(item.id)}>Del</button></div>
        </div>
    )
})

export default function App() {
    const [currentPage, setCurrentPage] = useState('selection')
    const [gatePassType, setGatePassType] = useState('RGP')
    const [formHeader, setFormHeader] = useState({ plant: '', vendor: '', place: '', department: '', requisitioner: '' })
    const [materialItems, setMaterialItems] = useState([])
    const [showModal, setShowModal] = useState(false)

    const createNewItem = () => ({ id: ++globalRowId, mChecked: false, tSelected: false, materialCode: `MAT-${globalRowId}`, materialDescription: '', quantity: 1, uom: 'PC', approxValue: '0.00', remarks: '' })

    const handleProceed = () => {
        if (materialItems.length === 0) setMaterialItems([createNewItem()])
        setCurrentPage('form')
    }

    const handleHeaderChange = useCallback((e) => {
        const { id, value } = e.target
        setFormHeader(prev => ({ ...prev, [id]: value }))
    }, [])

    const updateItem = useCallback((id, name, value) => {
        setMaterialItems(prev => prev.map(it => it.id === id ? { ...it, [name]: value } : it))
    }, [])

    const addRow = useCallback(() => setMaterialItems(prev => [...prev, createNewItem()]), [])
    const deleteRow = useCallback((id) => setMaterialItems(prev => { const out = prev.filter(p => p.id !== id); return out.length ? out : [createNewItem()] }), [])

    const handleSubmit = async () => {
        const payload = { header: { ...formHeader, gatePassType }, items: materialItems.map(({ id, ...rest }) => rest) }
        try {
            const res = await fetch('http://localhost:4000/submit', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
            const data = await res.json()
            setShowModal(true)
            console.log('Server response', data)
        } catch (err) {
            alert('Failed to send to server: ' + err.message)
        }
    }

    const pageTitle = useMemo(() => gatePassType === 'RGP' ? 'Returnable Gate Pass (RGP) Form' : 'Non Returnable Gate Pass (NRGP) Form', [gatePassType])

    const SelectionPage = (
        <div className="center-page">
            <div className="card selection-card">
                <h2>RGP Process</h2>
                <div className="options">
                    <label className="option"><input type="radio" name="gp" value="RGP" checked={gatePassType==='RGP'} onChange={()=>setGatePassType('RGP')} /> <span>Returnable gate pass</span></label>
                    <label className="option"><input type="radio" name="gp" value="NRGP" checked={gatePassType==='NRGP'} onChange={()=>setGatePassType('NRGP')} /> <span>Non returnable gate pass</span></label>
                </div>
                <div style={{marginTop:14}}><button className="continue-btn" onClick={handleProceed}>Continue</button></div>
            </div>
        </div>
    )

    const GatePassForm = (
        <div className="form-wrap">
            <h1>{pageTitle}</h1>
            <div className="card header-card">
                <div className="header-form">
                    <label htmlFor="plant">Plant</label>
                    <select id="plant" value={formHeader.plant} onChange={handleHeaderChange} className="small-select"><option value=""> </option><option>Plant A</option><option>Plant B</option></select>

                    <label htmlFor="vendor">Vendor</label>
                    <input id="vendor" value={formHeader.vendor} onChange={handleHeaderChange} />

                    <label htmlFor="place">Place</label>
                    <input id="place" value={formHeader.place} onChange={handleHeaderChange} />

                    <label htmlFor="department">Department</label>
                    <input id="department" value={formHeader.department} onChange={handleHeaderChange} />

                    <label htmlFor="requisitioner">Requisitioner</label>
                    <input id="requisitioner" value={formHeader.requisitioner} onChange={handleHeaderChange} />
                </div>
            </div>

            <div className="card table-card">
                <div className="table-header">
                    <div className="th m-col">M</div>
                    <div className="th t-col">T</div>
                    <div className="th code-col">Material code</div>
                    <div className="th desc-col">Material Description</div>
                    <div className="th qty-col">Qty</div>
                    <div className="th uom-col">Uom</div>
                    <div className="th val-col">Approx Value</div>
                    <div className="th action-col">Actions</div>
                </div>

                <div className="table-body">
                    {materialItems.map(item => (
                        <MaterialRow key={item.id} item={item} updateItem={updateItem} deleteItem={deleteRow} />
                    ))}
                </div>

                <div className="table-footer">
                    <div className="button-group">
                        <button className="add-btn" onClick={addRow}>Add Material Item</button>
                        <button className="save-btn" onClick={handleSubmit}>Save Gate Pass</button>
                    </div>
                </div>
            </div>

            <div style={{marginTop:12}}>
                <button className="link-back" onClick={() => setCurrentPage('selection')}>&larr; Back to Selection</button>
            </div>

            {showModal && (
                <div className="modal">
                    <div className="modal-content">
                        <h3>Success</h3>
                        <p>Gate Pass submitted successfully.</p>
                        <button onClick={() => setShowModal(false)}>Close</button>
                    </div>
                </div>
            )}
        </div>
    )

    return (
        <div className="app-root">
            <div className="container">
                {currentPage === 'selection' ? SelectionPage : GatePassForm}
            </div>
        </div>
    )
}

