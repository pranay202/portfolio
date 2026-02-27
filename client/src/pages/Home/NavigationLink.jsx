import React from 'react';
import { Link } from 'react-router-dom';

export const NavigationList = () => {
    return (
        <>
        <div className="heading-font xl:flex items-center gap-8 ml-18 pt-0 justify-center hidden">
              {/* SHOP route with dropdown on hover */}
              <div className="dropdown">
                <Link
                  to="/shop"
                  className="text-md 2xl:text-lg animated-underline dropdown-toggle"
                >
                  SHOP
                </Link>
                <div style={{ width: "44rem" }} className="dropdown-menu z-70">
                  <div className="dropdown-column">
                    <p className="dropdown-header">CATEGORY</p>
                    <Link to="/shop/bangles" className="dropdown-item">
                      Bangles
                    </Link>
                    <br />
                    <Link to="/shop/bracelets" className="dropdown-item">
                      Bracelet
                    </Link>
                    <br />
                    <Link to="/shop/head-jewelry" className="dropdown-item">
                      Head Jewelry
                    </Link>
                    <br />
                    <Link to="/shop/earrings" className="dropdown-item">
                      Earrings
                    </Link>
                    <br />
                    <Link to="/shop/poojaAccessories" className="dropdown-item">
                      Pooja Accessories
                    </Link>
                    <br />
                  </div>

                  <div
                    style={{ marginTop: "2.2rem" }}
                    className="dropdown-column"
                  >
                    <Link to="/shop/rings" className="dropdown-item">
                      Rings
                    </Link>
                    <br />
                    <Link to="/shop/mangalsutras" className="dropdown-item">
                      Mangalsutra
                    </Link>
                    <br />
                    <Link to="/shop/necklace" className="dropdown-item">
                      Necklace Sets
                    </Link>
                    <br />
                    <Link to="/shop/nose-pins" className="dropdown-item">
                      Nose Pins
                    </Link>
                    <br />
                    <Link to="/shop/home-decor" className="dropdown-item">
                      Home Decors
                    </Link>
                  </div>
                  <div
                    style={{ marginTop: "2.2rem" }}
                    className="dropdown-column"
                  >
                    <Link to="/shop/anklets" className="dropdown-item">
                      Anklets
                    </Link>

                    <br />
                    <Link to="/shop/brouche" className="dropdown-item">
                      Brouche
                    </Link>
                    <br/>
                    <Link to="/shop/toe-rings" className="dropdown-item">
                      Toe Rings
                    </Link>
                    <br />
                    <Link to="/shop/pendantSets" className="dropdown-item">
                      Pendant Sets
                    </Link>
                    <br />
                    <Link to="/shop/kid" className="dropdown-item">
                      Kids
                    </Link>
                    <br />
                  </div>
                  <div className="dropdown-column">
                    <p className="dropdown-header">GENDER</p>
                    <Link to="/shop/gender/women" className="dropdown-item">
                      Women
                    </Link>
                    <br />
                    <Link to="/shop/gender/men" className="dropdown-item">
                      Men
                    </Link>
                    <br />
                    <Link to="/shop/gender/kid" className="dropdown-item">
                      Kids
                    </Link>
                  </div>
                  {/* <div className="dropdown-column">
                    <p className="dropdown-header">PRICE BAND</p>
                    <Link to="/shop/under-25k" className="dropdown-item">
                      Under 25K
                    </Link>
                    <br />
                    <Link to="/shop/25000-50000" className="dropdown-item">
                      25K-50K
                    </Link>
                    <br />
                    <Link to="/shop/50k-1L" className="dropdown-item">
                      50K-1L
                    </Link>
                    <br />
                    <Link to="/shop/above-1L" className="dropdown-item">
                      1L & ABOVE
                    </Link>
                  </div> */}
                </div>
              </div>

              <Link
                to="/shop/best-sellers"
                className="text-md 2xl:text-lg animated-underline"
              >
                BEST SELLERS
              </Link>
              <Link
                to="/shop/earrings"
                className="text-md 2xl:text-lg animated-underline"
              >
                EARRINGS
              </Link>
              <Link
                to="/shop/rings"
                className="text-md 2xl:text-lg animated-underline"
              >
                RINGS
              </Link>
              <Link
                to="/shop/necklace"
                className="text-md 2xl:text-lg animated-underline"
              >
                NECKLACES
              </Link>
              <Link
                to="/shop/bracelets"
                className="text-md 2xl:text-lg animated-underline"
              >
                BRACELETS
              </Link>
              <Link
                to="/shop/bangles"
                className="text-md 2xl:text-lg animated-underline"
              >
                BANGLES
              </Link>
              <Link
                to="/shop/nose-pins"
                className="text-md 2xl:text-lg animated-underline"
              >
                NOSE PINS
              </Link>
              <Link
                to="/shop/pendantSets"
                className="text-md 2xl:text-lg animated-underline"
              >
                PENDANTS
              </Link>
              <Link
                to="/shop/brouche"
                className="text-md 2xl:text-lg animated-underline"
              >
                BROUCHE
              </Link>
            </div>
            </>
    );
};

export default NavigationList;