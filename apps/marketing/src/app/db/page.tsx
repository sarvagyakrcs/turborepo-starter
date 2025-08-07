'use server'
import { getUsers } from '@/tests/db'
import React from 'react'

type Props = {}

const page = async (props: Props) => {
  const users = await getUsers();
  return (
    <div>{users && users.length > 0 ? users.length : "No users"}</div>
  )
}

export default page