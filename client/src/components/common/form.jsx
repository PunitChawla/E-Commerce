import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
 

function CommonForm({formcontrols, formData, setFormdata,  onSubmit, ButtonText }){

    function renderInputsComponentType(getControlItem)
    {
        let element = null;
        const value = formData[getControlItem.name] || ''
        switch (getControlItem.componentType) {
            case 'input':
                element = <Input
                name ={getControlItem.placeholder}
                id = {getControlItem.name}
                type = {getControlItem.type}
                value = {value}
                onChange = {event=> setFormdata({
                    ...formData,
                    [getControlItem.name]:event.target.value,
                })}
                />
                break;
            case 'select':
                element = <Select onValueChange={value => setFormdata({
                    ...formData,
                    [getControlItem.name]:value,
                })} value = {value}>
                    <SelectTrigger className = "w-full">
                    <SelectValue placeholder = {getControlItem.placeholder} />
                    </SelectTrigger>
                    <SelectContent>
                        {
                            getControlItem.options && 
                            getControlItem.options.length > 0  ? 
                            getControlItem.options.map(optionItem => <SelectItem key={optionItem.id} value = {optionItem.id}></SelectItem>) : null
                        }
                    </SelectContent>
                </Select>
                break;
            case 'textarea':
                element = (
                    <Textarea
                    name= {getControlItem.name}
                    placeholder = {getControlItem.placeholder}
                    id = {getControlItem.id}
                    value = {value}
                    onChange = {event=> setFormdata({
                    ...formData,
                    [getControlItem.name]:event.target.value,
                })}
                />  
                )
                break;
        
            default:
                element = <Input
                name ={getControlItem.placeholder}
                id = {getControlItem.name}
                type = {getControlItem.type}
                value = {value}
                onChange = {event=> setFormdata({
                    ...formData,
                    [getControlItem.name]:event.target.value,
                })}
                />

                break;
        }
        return element
    }
    return (
        <form onSubmit={onSubmit}>
            <div className="flex flex-col gap-3">
                {
                    formcontrols.map(controlItem => <div className="grid w-full gap-1.5" key={controlItem.name}>
                        <Label className= "mb-1">{controlItem.label}</Label>
                        {renderInputsComponentType(controlItem)}
                    </div>)
                }
            </div>
            <Button type = "submit" className= "mt-2 w-full">{ ButtonText || 'Submit'}</Button>
        </form>
    )
} 
export default CommonForm