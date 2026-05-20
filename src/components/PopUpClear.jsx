import React,{useState} from 'react'
import '../index.css'


const PopUpClear = (props) => {
  
  return (
    <div className="modal fade" id="popUpClear" aria-hidden="true" aria-labelledby="exampleModalToggleLabel" tabindex="-1">
  <div className="modal-dialog modal-dialog-centered">
    <div className="modal-content bg-app">
      <div className="modal-header">
        <h1 className="modal-title fs-5" id="exampleModalToggleLabel"></h1>
      </div>
      <div className="modal-body text-white fw-semibold">
        Are You Sure to Delete All TODOs ?
          <div className="modal-footer">
        <button className='btn btn-outline-success' onClick={(e)=>props.clearStorage(e,props.isClear)} type="button" data-bs-dismiss="modal" aria-label="Close">Yes</button>
        <button className='btn btn-outline-danger' type="button" data-bs-dismiss="modal" aria-label="Close">No</button>
        </div>
      </div>
        </div>
  </div>
</div>
)
}

export default PopUpClear
