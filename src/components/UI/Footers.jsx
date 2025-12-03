import footerFooterData from '../../api/footerApi.json';
import { ImBooks } from "react-icons/im";
import { IoMdSettings } from "react-icons/io";
import { NavLink } from 'react-router-dom';


export const Footers = () => {

//Now we use the react icon but in json we cant able to use it directly and for secound we continue like list see mdsettings icons
const footerIcon = {
        ImBooks:<ImBooks />,
        IoMdSettings:<IoMdSettings />
};

    return(
        <>
        <footer className="footer-section">
            <div className="container grid grid-three-cols bottom-footer">
                {
                    footerFooterData.map((footerData)=>{
                        return(
                            <div className="footer-contact" key={footerData.id}>
                                {/* 
                                now here {footerIcon[footerData.icon] || footerData.icon} this is logic i use only use two react icon on the first two data you can see it in footerApi.json
                                || is say if not then use regualr emoji icon from json
                                */}
                                <div className="icon">{footerIcon[footerData.icon] || footerData.icon}</div>
                                <div className="footer-contact-text ">
                                    <p>{footerData.title}</p>
                                    <p>{footerData.detail}</p>
                                </div>
                            </div>
                        )
                    })
                }
            </div>

            <div className="copyright-area">
                <div className="container">
                    <div className='grid grid-two-cols'>
                        <div className='copyright-text'>
                            <p>Copyright © 2024 BSL. All rights reserved.
                                <NavLink to="/"> Privacy Policy</NavLink> |
                                <NavLink to="/">Service</NavLink>
                            </p>
                        </div>
                        <div className='footer-social-icons'>
                                <NavLink to="/"> Facebook</NavLink> |
                                <NavLink to="/"> Twitter</NavLink> |
                                <NavLink to="/"> Instagram</NavLink>
                        </div>
                    </div>
                </div>
            </div>

        </footer>
        </>
    )
}