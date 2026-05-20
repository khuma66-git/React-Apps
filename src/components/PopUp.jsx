import React,{useState} from 'react'
import '../index.css'



const PopUp = (props) => {
   const [confirmed, setConfirmed] = useState(false);
  return (
    <div className="modal fade" id="popUp" aria-hidden="true" aria-labelledby="exampleModalToggleLabel" tabindex="-1">
  <div className="modal-dialog modal-dialog-centered">
    <div className="modal-content bg-app">
      <div className="modal-header">
        <h1 className="modal-title fs-5" id="exampleModalToggleLabel"></h1>
      </div>
      <div className="modal-body text-white fw-semibold">
        Are You Sure to Delete this TODO ?
          <div className="modal-footer">
        <button className='btn btn-success' onClick={(e)=>props.isConfirmed(e,props.deleteId)} type="button" data-bs-dismiss="modal" aria-label="Close">Yes</button>
        <button className='btn btn-danger' type="button" data-bs-dismiss="modal" aria-label="Close">No</button>
        </div>
      </div>
        </div>
  </div>
</div>
)
}

export default PopUp
