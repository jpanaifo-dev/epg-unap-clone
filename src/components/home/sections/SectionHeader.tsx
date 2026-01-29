'use client'

import { Button, Divider } from '@heroui/react'
import Link from 'next/link'
import { IconArrowNarrowRight } from '@tabler/icons-react'

interface SectionHeaderProps {
  title: string
  linkHref: string
  linkText: string
}

export const SectionHeader = ({
  title,
  linkHref,
  linkText
}: SectionHeaderProps) => {
  return (
    <div className="mb-4 w-full">
      <h3 className="text-xl xl:text-2xl font-bold pb-7">{title}</h3>
      <Divider />
      <div className="w-full flex justify-end mt-2">
        <Button
          variant="light"
          color="primary"
          endContent={<IconArrowNarrowRight size={24} stroke={1} />}
          as={Link}
          href={linkHref}
        >
          {linkText}
        </Button>
      </div>
    </div>
  )
}
