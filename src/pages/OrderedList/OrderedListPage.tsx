import React, { useCallback } from 'react'
import { Reorder, AnimatePresence } from 'framer-motion'
import styled from 'styled-components'
// import { useProducts } from 'redux/product/productHooks'
import Item from './Item'

const ListWrapper = styled.div`
	padding: 20px 0;
	background-color: #aec4e6;
`
export type IList = {
	id: number
	value: string
}
const initialItems: IList[] = [
    { id: 1, value: '🍅 Tomato', },
    { id: 2, value: '🥒 Cucumber', },
    { id: 3, value: '🧀 Cheese', },
    { id: 4, value: '🥬 Lettuce', }
]
const OrderedList = () => {
    const [items, setItems] = React.useState<Array<IList>>(initialItems)
    // const { products, } = useProducts()

    const handleUp = useCallback(
        (index: number) => {
            const list = [...items]
            if (index === 0) return
            const temp = list[index]
            list[index] = list[index - 1]
            list[index - 1] = temp
            setItems(list)
            console.log(items)

            console.log('up')
        },
        [items]
    )

    const handleDown = useCallback(
        (index: number) => {
            const list = [...items]
            if (index === list.length - 1) return
            const temp = list[index]
            list[index] = list[index + 1]
            list[index + 1] = temp
            setItems(list)
        },
        [items]
    )

    return (
        <AnimatePresence
            initial={false}
            exitBeforeEnter={true}
            onExitComplete={() => null}
        >
            <ListWrapper>
                <h2>Drag and drop order list:</h2>
                <Reorder.Group axis="y" values={items} onReorder={setItems}>
                    {items?.length > 0 &&
						items.map((item: any, idx: number) => (
						    <Item
						        key={idx}
						        item={item}
						        onDown={() => handleDown(idx)}
						        onUp={() => handleUp(idx)}
						    />
						))}
                </Reorder.Group>
            </ListWrapper>
        </AnimatePresence>
    )
}

export default OrderedList
