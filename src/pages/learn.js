import { Component, useState } from "react"
import '../assets/learn.scss'
import 'primeflex/primeflex.css'
import lego from '../assets/lego_block.webp'
import spidey from '../assets/spidey.jpg'
import state from '../assets/usestate.png' 
import useprops from "../assets/properties.jpg"
import sytnaxPict from "../assets/syntax.png"
import rtnImg from '../assets/rtn.png'
import kondisiImg from '../assets/kondisi.png'
import { Accordion, AccordionTab } from 'primereact/accordion';
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import { component, fungsi, jenisDataCode, kondisi, passProps, pembandingCode, rtn, useProps, usestate, usesyntax } from "../components/files/codingFiles";
import Editor from "../components/editor"

const Learn = () => {
    const [flip, setFlip] = useState({
        component: false,
        passProps: false,
        useProps: false,
        usestate: false,
        syntax: false,
        rtn: false,
        fungsi: false,
        kondisi: false,
        pembanding: false,
        jenisData: false,
    })

    const footer = (id) => {
        return (
                <Button
                    id={id}
                    label={!flip[id] ? "Coding!" : "Kembali"}
                    onClick={() => setFlip({...flip, [id]: !flip[id]})}
                />
        )
    }
    
    return(
        <div className="C-Learn py-2 px-3">
            <div className="flex flex-column w-full">
                <h1>Area Belajar</h1>
                <div className="grid row-gap-3 md:row-gap-0">
                    <div className={!flip.component ? 'col-12 md:col-6 lg:col-3' : 'col-12'}>
                        <Card
                            className="flex flex-column h-full"
                            header={!flip.component && <img src={lego} className="w-full" />}
                            footer={footer('component')}
                            title="Component"
                            subTitle={!flip.component && <div className="flex flex-column"><span>React = Lego</span><span>Component = Blok lego</span></div>}
                        >
                            {!flip.component ?
                                <div className="flex flex-column gap-2">
                                    <span>Tiap component itu 1 piece dari UI, sama deng lego yg ja bongkar pasang, react p UI le ja bongkar pasang.</span>
                                    <span>Lego bongkar pasang blok, react bongkar pasang component </span>
                                    <span>pages, component, file js apapun itu di dalam react smua adalah component</span>
                                </div>
                                :
                                <Editor
                                    code={component}
                                />
                            }
                        </Card>
                    </div>                    
                    <div className={!flip.passProps ? 'col-12 md:col-6 lg:col-3' : 'col-12'}>
                        <Card
                            className="flex flex-column h-full"
                            header={!flip.passProps && <img src={spidey} className="w-full" />}
                            footer={footer('passProps')}
                            title="Passing Props"
                            subTitle={!flip.passProps && 'Input/Custom for component'}
                        >
                            {!flip.passProps ?
                                <div className="flex flex-column gap-2">
                                    <span>Props(Properties) itu gunanya for kase data/custom component yg trg so beking.</span>
                                    <span>Component, pake ni data ee!</span>
                                    <span>component, pake ni style/className/id ee!</span>
                                </div>
                                :
                                <Editor
                                    code={passProps}
                                />
                            }
                        </Card>
                    </div>
                    <div className={!flip.useProps ? 'col-12 md:col-6 lg:col-3' : 'col-12'}>
                        <Card
                            className="flex flex-column h-full"
                            header={!flip.useProps && <img src={useprops} className="w-full" />}
                            footer={footer('useProps')}
                            title="Pake Props"
                            subTitle={!flip.useProps && 'Input/Custom for component'}
                        >
                            {!flip.useProps ?
                                <div className="flex flex-column gap-2">
                                    <span>Props yang component laeng so kase akang props, boleh mo pangge tu props itu for dia pake.</span>
                                    <span>Tinggal pangge props.namaProps</span>
                                </div>
                                :
                                <Editor
                                    code={useProps}
                                />
                            }
                        </Card>
                    </div>
                    <div className={!flip.usestate ? 'col-12 md:col-6 lg:col-3' : 'col-12'}>
                        <Card
                            className="flex flex-column h-full"
                            header={!flip.usestate && <img src={state} className="w-full" />}
                            footer={footer('usestate')}
                            title="useState"
                            subTitle={!flip.usestate && 'useState = pake ini dulu'}
                        >
                            {!flip.usestate ?
                                <div className="flex flex-column gap-2">
                                    <span className="text-cyan-500">const [cinta, setCinta] = useState('banget')</span>
                                    <span>di useState ada 3 bagian:</span>
                                    <span><span className="text-cyan-500">cinta</span> = tampa dp data disimpan</span>
                                    <span><span className="text-cyan-500">setCinta</span> = fungsi for ganti data yg disimpan di dalam cinta</span>
                                    <span><span className="text-cyan-500">useState('banget')</span> = kalo blm ada data baru, pake ini dulu</span>
                                </div>
                                :
                                <Editor
                                    code={usestate}
                                />
                            }
                        </Card>
                    </div>
                    <div className={!flip.syntax ? 'col-12 md:col-6 lg:col-3' : 'col-12'}>
                        <Card
                            className="flex flex-column h-full"
                            header={!flip.syntax && <img src={sytnaxPict} className="w-full" />}
                            footer={footer('syntax')}
                            title="Syntax"
                            subTitle={!flip.syntax && 'JSX = HTML dalam JavaScript'}
                        >
                            {!flip.syntax ?
                                <div className="flex flex-column gap-2">
                                    <span>JS=logic, JSX=UI</span>
                                    <span>{`{ }`} = "ta mau se maso JavaScript disini"</span>
                                    <span>{`( )`} = "samua baris dalam sini satu group"</span>
                                    <span>{`=>`} = "dp fungsi ini neh react"</span>
                                </div>
                                :
                                <Editor
                                    code={usesyntax}
                                    showConsole
                                />
                            }
                        </Card>
                    </div>
                    <div className={!flip.rtn ? 'col-12 md:col-6 lg:col-3' : 'col-12'}>
                        <Card
                            className="flex flex-column h-full"
                            header={!flip.rtn && <img src={rtnImg} className="w-full" />}
                            footer={footer('rtn')}
                            title="Return"
                            subTitle={!flip.rtn && 'Return = napa yg nga minta'}
                        >
                            {!flip.rtn ?
                                <div className="flex flex-column gap-2">
                                    <span>Waktu pangge fungsi, ada 2 jenis yang trg boleh lakukan:</span>
                                    <span>1. Ba suruh</span>
                                    <span>2. Ba minta</span>
                                    <span>Waktu pangge fungsi for ba suruh, trg nd perlu pake return, karna tu fungsi yg lakukan</span>
                                    <span>Waktu pangge fungsi for ba minta, trg musti pake return spaya trg dapa apa yg trg minta</span>
                                </div>
                                :
                                <Editor
                                    code={rtn}
                                />
                            }
                        </Card>
                    </div>
                    <div className={!flip.fungsi ? 'col-12 md:col-6 lg:col-3' : 'col-12'}>
                        <Card
                            className="flex flex-column h-full"
                            header={!flip.fungsi && <img src={rtnImg} className="w-full" />}
                            footer={footer('fungsi')}
                            title="Function"
                            subTitle={!flip.fungsi && 'function & const'}
                        >
                            {!flip.fungsi ?
                                <div className="flex flex-column gap-2">
                                    <span>React ada 2 cara for beking fungsi:</span>
                                    <span>1. function nama(){`{ *dp coding logic disini* }`}</span>
                                    <span>2. const nama = () {`=> { *dp coding logic disini* }`}</span>
                                    <span>function boleh pangge sblm di deklarasi</span>
                                    <span>const cm boleh pangge setelah di deklarasi</span>
                                </div>
                                :
                                <Editor
                                    code={fungsi}
                                />
                            }
                        </Card>
                    </div>
                    <div className={!flip.kondisi ? 'col-12 md:col-6 lg:col-3' : 'col-12'}>
                        <Card
                            className="flex flex-column h-full"
                            header={!flip.kondisi && <img src={kondisiImg} className="w-full" />}
                            footer={footer('kondisi')}
                            title="Kondisi"
                            subTitle={!flip.kondisi && 'if else & ternary'}
                        >
                            {!flip.kondisi ?
                                <div className="flex flex-column gap-2">
                                    <span>Ternary operator itu cm versi pendek dari if else</span>
                                    <span>Ternary ada 3 simbol:</span>
                                    <span>1. ? = betul ato?</span>
                                    <span>2. : = kalo nd btl, brrti</span>
                                    <span>3. && = kalo betul, brrti</span>
                                </div>
                                :
                                <Editor
                                    code={kondisi}
                                    style={{height: '85vh'}}
                                />
                            }
                        </Card>
                    </div>
                    <div className={!flip.pembanding ? 'col-12 md:col-6 lg:col-3' : 'col-12'}>
                        <Card
                            className="flex flex-column h-full"
                            header={!flip.pembanding && <img src="https://www.corralet.com/wp-content/uploads/2025/04/como-hacer-que-un-perro-se-lleve-bien-con-un-gato-1024x726.jpg" className="w-full" />}
                            footer={footer('pembanding')}
                            title="Pembanding"
                            subTitle={!flip.pembanding && 'pembanding pake simbol'}
                        >
                            {!flip.pembanding ?
                                <div className="flex flex-column gap-2">
                                    <span>Pembanding ada:</span>
                                    <span>1. === &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;sama dengan</span>
                                    <span>2. !== &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;tidak sama dengan</span>
                                    <span>3. = &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;ganti nilai dari sisi kiri pake yg di sisi kanan</span>
                                    <span>4. || &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;atau</span>
                                    <span>5. && &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;dan</span>
                                    <span>6. {`>`} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;lebih dari</span>
                                    <span>7. {`<`} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;kurang dari</span>
                                    <span>8. {`>=`} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;lebih dari atau sama dengan</span>
                                    <span>9. {`<=`} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;kurang dari atau kurang dengan</span>
                                </div>
                                :
                                <Editor
                                    code={pembandingCode}
                                    style={{height: '85vh'}}
                                />
                            }
                        </Card>
                    </div>
                    <div className={!flip.jenisData ? 'col-12 md:col-6 lg:col-3' : 'col-12'}>
                        <Card
                            className="flex flex-column h-full"
                            header={!flip.jenisData && <img src="https://miro.medium.com/v2/resize:fit:1200/1*yTA0BdSwJKDagFQovWRujw.jpeg" className="w-full" />}
                            footer={footer('jenisData')}
                            title="Jenis Data"
                            subTitle={!flip.jenisData && 'Jenis data ada 5'}
                        >
                            {!flip.jenisData ?
                                <div className="flex flex-column gap-2">
                                    <span>1. {`{}`} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Object</span>
                                    <span>2. {`[]`} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Array</span>
                                    <span>3. '' ato "" &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;String</span>
                                    <span>4. 123 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Number</span>
                                    <span>5. True/False &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Boolean</span>

                                    <span>For object dg array ada yg namanya nested object/nested arrray</span>
                                    <span>nested object itu ada object di dalam object</span>
                                    <span>nested array itu ada array di dalam array</span>
                                    <span>ini trg bahas nnti, karna kalo skrg nga mo bingo</span>
                                </div>
                                :
                                <Editor
                                    code={jenisDataCode}
                                    style={{height: '85vh'}}
                                />
                            }
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Learn