import React from 'react'
import { motion, Reorder, useMotionValue } from 'framer-motion'
import { useRaisedShadow } from './useRaisedShadow'
import styled from 'styled-components'
import { AiFillCaretDown, AiFillCaretUp } from 'react-icons/ai'
import { IList } from './OrderedListPage'
const ItemCss = styled.div`
	display: flex;
	justify-content: space-between;
	padding: 10px 20px;
	margin: 10px;
	background-color: white;
`
const OrderBtn = styled(motion.span)`
	display: flex;
	flex-direction: column;
	cursor: pointer;
`
interface Props {
	item: IList
	onUp: () => void
	onDown: () => void
}
const Item = ({ item, onUp, onDown, }: Props) => {
    const y = useMotionValue(0)
    const boxShadow = useRaisedShadow(y)
    return (
        <Reorder.Item value={item} id={item + ''} style={{ boxShadow, y, }}>
            <ItemCss>
                {item.value}
                <OrderBtn>
                    <AiFillCaretUp onClick={onUp} />
                    <AiFillCaretDown onClick={onDown} />
                </OrderBtn>
            </ItemCss>
        </Reorder.Item>
    )
}

export default Item
